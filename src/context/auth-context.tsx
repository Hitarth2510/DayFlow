'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  User,
  Company,
  AuthState,
  SignUpData,
  SignInData,
  UserRole,
} from '@/types';
import { generateLoginId, generateMockEmployees } from '@/lib/mock-data';

interface AuthContextType extends AuthState {
  signUp: (data: SignUpData) => Promise<void>;
  signIn: (data: SignInData) => Promise<void>;
  signOut: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    company: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('dayflow_user');
    const storedCompany = localStorage.getItem('dayflow_company');

    if (storedUser && storedCompany) {
      setState({
        user: JSON.parse(storedUser),
        company: JSON.parse(storedCompany),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const signUp = useCallback(async (data: SignUpData): Promise<void> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Generate company code from company name
    const companyCode = data.companyName
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 4);

    const company: Company = {
      id: crypto.randomUUID(),
      name: data.companyName,
      code: companyCode,
      logo: data.companyLogo ? URL.createObjectURL(data.companyLogo) : undefined,
      createdAt: new Date().toISOString(),
    };

    const nameParts = data.name.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || 'Admin';

    const loginId = generateLoginId(companyCode, firstName, lastName, 1);

    const user: User = {
      id: crypto.randomUUID(),
      loginId,
      email: data.email,
      name: data.name,
      firstName,
      lastName,
      phone: data.phone,
      role: 'ADMIN',
      companyId: company.id,
      createdAt: new Date().toISOString(),
    };

    // Store in localStorage
    localStorage.setItem('dayflow_user', JSON.stringify(user));
    localStorage.setItem('dayflow_company', JSON.stringify(company));

    // Generate mock employees for this company
    const mockEmployees = generateMockEmployees(company.id, companyCode);
    localStorage.setItem('dayflow_employees', JSON.stringify(mockEmployees));

    setState({
      user,
      company,
      isAuthenticated: true,
      isLoading: false,
    });
  }, []);

  const signIn = useCallback(async (data: SignInData): Promise<void> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check for stored users (mock implementation)
    const storedUser = localStorage.getItem('dayflow_user');
    const storedCompany = localStorage.getItem('dayflow_company');
    const storedEmployees = localStorage.getItem('dayflow_employees');

    // Check if it's the admin user
    if (storedUser && storedCompany) {
      const adminUser: User = JSON.parse(storedUser);
      if (adminUser.loginId === data.loginId) {
        setState({
          user: adminUser,
          company: JSON.parse(storedCompany),
          isAuthenticated: true,
          isLoading: false,
        });
        return;
      }
    }

    // Check if it's an employee
    if (storedEmployees && storedCompany) {
      const employees: User[] = JSON.parse(storedEmployees);
      const employee = employees.find((emp) => emp.loginId === data.loginId);
      if (employee) {
        localStorage.setItem('dayflow_current_user', JSON.stringify(employee));
        setState({
          user: employee,
          company: JSON.parse(storedCompany),
          isAuthenticated: true,
          isLoading: false,
        });
        return;
      }
    }

    // Demo mode: Create a demo user if loginId starts with DAYF (demo company code)
    if (data.loginId.startsWith('DAYF')) {
      const isAdmin = data.loginId.includes('AD');
      const demoCompany = {
        id: 'demo-company',
        name: 'Dayflow',
        code: 'DAYF',
        createdAt: new Date().toISOString(),
      };

      const demoUser: User = {
        id: isAdmin ? 'demo-admin' : `demo-emp-${Date.now()}`,
        loginId: data.loginId,
        email: isAdmin ? 'admin@dayflow.com' : 'employee@dayflow.com',
        name: isAdmin ? 'Admin User' : 'Employee',
        firstName: isAdmin ? 'Admin' : 'Employee',
        lastName: 'User',
        phone: '+1 234-567-8900',
        role: isAdmin ? 'ADMIN' : 'EMPLOYEE',
        companyId: demoCompany.id,
        createdAt: new Date().toISOString(),
      };

      // Store demo data
      if (isAdmin) {
        localStorage.setItem('dayflow_user', JSON.stringify(demoUser));
        localStorage.setItem('dayflow_company', JSON.stringify(demoCompany));
        // Generate mock employees for demo
        const mockEmployees = generateMockEmployees(demoCompany.id, demoCompany.code);
        localStorage.setItem('dayflow_employees', JSON.stringify(mockEmployees));
      }

      setState({
        user: demoUser,
        company: demoCompany,
        isAuthenticated: true,
        isLoading: false,
      });
      return;
    }

    throw new Error('Invalid login credentials');
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem('dayflow_current_user');
    setState({
      user: null,
      company: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  const updateUser = useCallback((user: User) => {
    if (user.role === 'ADMIN' || user.role === 'HR') {
      localStorage.setItem('dayflow_user', JSON.stringify(user));
    } else {
      const employees = JSON.parse(localStorage.getItem('dayflow_employees') || '[]');
      const updatedEmployees = employees.map((emp: User) =>
        emp.id === user.id ? user : emp
      );
      localStorage.setItem('dayflow_employees', JSON.stringify(updatedEmployees));
    }
    setState((prev) => ({ ...prev, user }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signUp,
        signIn,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useIsAdmin() {
  const { user } = useAuth();
  return user?.role === 'ADMIN' || user?.role === 'HR';
}
