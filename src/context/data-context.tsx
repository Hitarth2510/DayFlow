'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  User,
  EmployeeProfile,
  SalaryInfo,
  AttendanceRecord,
  TimeOffRequest,
  TimeOffBalance,
} from '@/types';
import {
  generateMockProfiles,
  generateMockSalaryInfo,
  generateMockAttendance,
  generateMockTimeOffRequests,
  generateMockTimeOffBalance,
} from '@/lib/mock-data';
import { useAuth } from './auth-context';

interface DataContextType {
  employees: User[];
  profiles: EmployeeProfile[];
  attendance: AttendanceRecord[];
  timeOffRequests: TimeOffRequest[];
  timeOffBalances: Map<string, TimeOffBalance>;
  salaryInfo: Map<string, SalaryInfo>;
  // Employee methods
  getEmployee: (id: string) => User | undefined;
  getProfile: (userId: string) => EmployeeProfile | undefined;
  getSalaryInfo: (userId: string) => SalaryInfo | undefined;
  updateSalaryInfo: (userId: string, data: Partial<SalaryInfo>) => void;
  // Attendance methods
  getAttendanceByUser: (userId: string, month: number, year: number) => AttendanceRecord[];
  getAttendanceByDate: (date: string) => AttendanceRecord[];
  checkIn: (userId: string) => void;
  checkOut: (userId: string) => void;
  getTodayAttendance: (userId: string) => AttendanceRecord | undefined;
  // Time Off methods
  getTimeOffByUser: (userId: string) => TimeOffRequest[];
  getTimeOffBalance: (userId: string) => TimeOffBalance | undefined;
  createTimeOffRequest: (request: Omit<TimeOffRequest, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTimeOffStatus: (requestId: string, status: 'Approved' | 'Rejected') => void;
  // Refresh data
  refreshData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const { user, company, isAuthenticated } = useAuth();
  const [employees, setEmployees] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<EmployeeProfile[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [timeOffRequests, setTimeOffRequests] = useState<TimeOffRequest[]>([]);
  const [timeOffBalances, setTimeOffBalances] = useState<Map<string, TimeOffBalance>>(new Map());
  const [salaryInfo, setSalaryInfo] = useState<Map<string, SalaryInfo>>(new Map());

  const refreshData = useCallback(() => {
    if (!isAuthenticated || !company) return;

    // Load employees
    const storedEmployees = localStorage.getItem('dayflow_employees');
    let emps: User[] = storedEmployees ? JSON.parse(storedEmployees) : [];
    
    // Include admin user in employees list for admin view
    const adminUser = localStorage.getItem('dayflow_user');
    if (adminUser) {
      const admin = JSON.parse(adminUser);
      if (!emps.find(e => e.id === admin.id)) {
        emps.unshift(admin);
      }
    }

    // Include current user if they are an employee
    if (user && !emps.find(e => e.id === user.id)) {
      emps.push(user);
    }
    
    setEmployees(emps);

    // Generate profiles for all employees
    const profs = generateMockProfiles(emps);
    setProfiles(profs);

    // Generate attendance for current month
    const now = new Date();
    const allAttendance: AttendanceRecord[] = [];
    emps.forEach((emp) => {
      const empAttendance = generateMockAttendance(emp.id, now.getMonth() + 1, now.getFullYear());
      allAttendance.push(...empAttendance);
    });
    
    // Load any stored attendance
    const storedAttendance = localStorage.getItem('dayflow_attendance');
    if (storedAttendance) {
      const stored = JSON.parse(storedAttendance);
      // Merge with generated, preferring stored
      stored.forEach((record: AttendanceRecord) => {
        const existingIndex = allAttendance.findIndex(
          (a) => a.userId === record.userId && a.date === record.date
        );
        if (existingIndex >= 0) {
          allAttendance[existingIndex] = record;
        } else {
          allAttendance.push(record);
        }
      });
    }
    setAttendance(allAttendance);

    // Generate time off requests - always regenerate to ensure fresh demo data
    // Check if we need to regenerate (for demo purposes, regenerate if no "current" leave exists)
    const storedTimeOff = localStorage.getItem('dayflow_timeoff');
    let needsRegeneration = !storedTimeOff;
    
    if (storedTimeOff) {
      const parsed = JSON.parse(storedTimeOff);
      // Check if any request has the "current" id pattern (new demo data format)
      const hasCurrentLeave = parsed.some((r: TimeOffRequest) => r.id.includes('-current'));
      if (!hasCurrentLeave) {
        needsRegeneration = true;
      }
    }

    if (needsRegeneration) {
      const requests = generateMockTimeOffRequests(emps);
      setTimeOffRequests(requests);
      localStorage.setItem('dayflow_timeoff', JSON.stringify(requests));
    } else {
      setTimeOffRequests(JSON.parse(storedTimeOff!));
    }

    // Generate time off balances for all employees
    const balances = new Map<string, TimeOffBalance>();
    emps.forEach((emp) => {
      balances.set(emp.id, generateMockTimeOffBalance(emp.id));
    });
    setTimeOffBalances(balances);

    // Generate salary info for all employees
    const salaries = new Map<string, SalaryInfo>();
    const storedSalaries = localStorage.getItem('dayflow_salaries');
    if (storedSalaries) {
      const stored = JSON.parse(storedSalaries);
      Object.entries(stored).forEach(([odUserId, salary]) => {
        salaries.set(odUserId, salary as SalaryInfo);
      });
    }
    // Generate missing salary info
    emps.forEach((emp, index) => {
      if (!salaries.has(emp.id)) {
        const baseSalary = 50000 + (index * 10000) + Math.floor(Math.random() * 20000);
        salaries.set(emp.id, generateMockSalaryInfo(emp.id, baseSalary));
      }
    });
    setSalaryInfo(salaries);
  }, [isAuthenticated, company, user]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const getEmployee = useCallback(
    (id: string) => employees.find((e) => e.id === id),
    [employees]
  );

  const getProfile = useCallback(
    (userId: string) => profiles.find((p) => p.userId === userId),
    [profiles]
  );

  const getSalaryInfo = useCallback(
    (userId: string) => salaryInfo.get(userId),
    [salaryInfo]
  );

  const updateSalaryInfo = useCallback((userId: string, data: Partial<SalaryInfo>) => {
    setSalaryInfo((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(userId);
      if (existing) {
        const updated = { ...existing, ...data };
        // Recalculate derived values
        const basicSalary = (updated.monthlyWage * updated.basicSalaryPercent) / 100;
        const hra = (basicSalary * updated.hraPercent) / 100;
        const performanceBonus = (updated.monthlyWage * updated.performanceBonusPercent) / 100;
        const lta = (updated.monthlyWage * updated.ltaPercent) / 100;
        const componentsSum = basicSalary + hra + updated.standardAllowance + performanceBonus + lta;
        const fixedAllowance = updated.monthlyWage - componentsSum;
        const pfEmployee = (basicSalary * updated.pfEmployeePercent) / 100;
        const pfEmployer = (basicSalary * updated.pfEmployerPercent) / 100;
        const totalDeductions = pfEmployee + updated.professionalTax;
        const netSalary = updated.monthlyWage - totalDeductions;

        const finalSalary: SalaryInfo = {
          ...updated,
          yearlyWage: updated.monthlyWage * 12,
          basicSalary,
          hra,
          performanceBonus,
          lta,
          fixedAllowance,
          pfEmployee,
          pfEmployer,
          grossSalary: updated.monthlyWage,
          totalDeductions,
          netSalary,
        };
        newMap.set(userId, finalSalary);

        // Persist to localStorage
        const storedSalaries = localStorage.getItem('dayflow_salaries');
        const salaries = storedSalaries ? JSON.parse(storedSalaries) : {};
        salaries[userId] = finalSalary;
        localStorage.setItem('dayflow_salaries', JSON.stringify(salaries));
      }
      return newMap;
    });
  }, []);

  const getAttendanceByUser = useCallback(
    (userId: string, month: number, year: number) =>
      attendance.filter((a) => {
        const date = new Date(a.date);
        return a.userId === userId && date.getMonth() + 1 === month && date.getFullYear() === year;
      }),
    [attendance]
  );

  const getAttendanceByDate = useCallback(
    (date: string) => attendance.filter((a) => a.date === date),
    [attendance]
  );

  const getTodayAttendance = useCallback(
    (userId: string) => {
      const today = new Date().toISOString().split('T')[0];
      return attendance.find((a) => a.userId === userId && a.date === today);
    },
    [attendance]
  );

  const checkIn = useCallback((userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newRecord: AttendanceRecord = {
      id: `att-${userId}-${today}`,
      userId,
      date: today,
      checkIn: timeString,
      checkOut: undefined,
      workHours: 0,
      extraHours: 0,
      status: 'Present',
    };

    setAttendance((prev) => {
      const filtered = prev.filter((a) => !(a.userId === userId && a.date === today));
      const updated = [...filtered, newRecord];
      
      // Persist to localStorage
      const storedAttendance = localStorage.getItem('dayflow_attendance');
      const stored = storedAttendance ? JSON.parse(storedAttendance) : [];
      const filteredStored = stored.filter(
        (a: AttendanceRecord) => !(a.userId === userId && a.date === today)
      );
      filteredStored.push(newRecord);
      localStorage.setItem('dayflow_attendance', JSON.stringify(filteredStored));
      
      return updated;
    });
  }, []);

  const checkOut = useCallback((userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    setAttendance((prev) => {
      const updated = prev.map((a) => {
        if (a.userId === userId && a.date === today && a.checkIn) {
          const checkInParts = a.checkIn.split(':');
          const checkInMinutes = parseInt(checkInParts[0]) * 60 + parseInt(checkInParts[1]);
          const checkOutMinutes = now.getHours() * 60 + now.getMinutes();
          const workHours = parseFloat(((checkOutMinutes - checkInMinutes) / 60).toFixed(2));
          const extraHours = workHours > 8 ? parseFloat((workHours - 8).toFixed(2)) : 0;

          const updatedRecord = {
            ...a,
            checkOut: timeString,
            workHours,
            extraHours,
          };

          // Persist to localStorage
          const storedAttendance = localStorage.getItem('dayflow_attendance');
          const stored = storedAttendance ? JSON.parse(storedAttendance) : [];
          const filteredStored = stored.filter(
            (s: AttendanceRecord) => !(s.userId === userId && s.date === today)
          );
          filteredStored.push(updatedRecord);
          localStorage.setItem('dayflow_attendance', JSON.stringify(filteredStored));

          return updatedRecord;
        }
        return a;
      });
      return updated;
    });
  }, []);

  const getTimeOffByUser = useCallback(
    (userId: string) => timeOffRequests.filter((r) => r.userId === userId),
    [timeOffRequests]
  );

  const getTimeOffBalance = useCallback(
    (userId: string) => timeOffBalances.get(userId),
    [timeOffBalances]
  );

  const createTimeOffRequest = useCallback((request: Omit<TimeOffRequest, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newRequest: TimeOffRequest = {
      ...request,
      id: `timeoff-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTimeOffRequests((prev) => {
      const updated = [...prev, newRequest];
      localStorage.setItem('dayflow_timeoff', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateTimeOffStatus = useCallback((requestId: string, status: 'Approved' | 'Rejected') => {
    setTimeOffRequests((prev) => {
      const updated = prev.map((r) =>
        r.id === requestId ? { ...r, status, updatedAt: new Date().toISOString() } : r
      );
      localStorage.setItem('dayflow_timeoff', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <DataContext.Provider
      value={{
        employees,
        profiles,
        attendance,
        timeOffRequests,
        timeOffBalances,
        salaryInfo,
        getEmployee,
        getProfile,
        getSalaryInfo,
        updateSalaryInfo,
        getAttendanceByUser,
        getAttendanceByDate,
        getTodayAttendance,
        checkIn,
        checkOut,
        getTimeOffByUser,
        getTimeOffBalance,
        createTimeOffRequest,
        updateTimeOffStatus,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
