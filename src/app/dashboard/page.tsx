'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useData } from '@/context/data-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { EmployeeCard, WorkStatus } from '@/components/employees/employee-card';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { employees, attendance, timeOffRequests } = useData();
  const router = useRouter();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';

  useEffect(() => {
    if (!isLoading && isAuthenticated && !isAdmin) {
      // Employees go directly to their profile
      router.push('/profile');
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  // Get work status for each employee
  // - present (green dot): Employee is checked in today
  // - on-leave (airplane icon): Employee has approved time off today
  // - absent (yellow dot): Employee is not present and has no approved leave
  const getWorkStatus = (employeeId: string): WorkStatus => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if employee is on approved leave today
    const isOnLeave = timeOffRequests.some((request) => {
      if (request.userId !== employeeId) return false;
      if (request.status !== 'Approved') return false;
      const startDate = new Date(request.startDate);
      const endDate = new Date(request.endDate);
      const todayDate = new Date(today);
      return todayDate >= startDate && todayDate <= endDate;
    });
    
    if (isOnLeave) return 'on-leave';
    
    // Check attendance
    const attendanceRecord = attendance.find(
      (a) => a.userId === employeeId && a.date === today
    );
    
    if (attendanceRecord?.checkIn) return 'present';
    
    return 'absent';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Employees</h1>
          <p className="text-muted-foreground">
            View and manage all employees in your organization
          </p>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span>Present in office</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-500" />
            <span>On leave</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span>Absent</span>
          </div>
        </div>

        {/* Employee Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {employees
            .filter((employee) => employee.role === 'EMPLOYEE')
            .map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              workStatus={getWorkStatus(employee.id)}
              onClick={() => router.push(`/employees/${employee.id}`)}
            />
          ))}
        </div>

        {employees.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No employees found. Add your first employee to get started.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
