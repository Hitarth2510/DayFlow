'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User } from '@/types';

// Default password for all users
const DEFAULT_PASSWORD = 'Pass@123';

interface AvailableUser {
  id: string;
  loginId: string;
  name: string;
  role: 'ADMIN' | 'EMPLOYEE' | 'HR';
}

export default function SignInPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<'ADMIN' | 'EMPLOYEE'>('EMPLOYEE');
  const [availableUsers, setAvailableUsers] = useState<AvailableUser[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  const [formData, setFormData] = useState({
    loginId: '',
    password: DEFAULT_PASSWORD,
  });

  // Load available users from localStorage
  useEffect(() => {
    const loadUsers = () => {
      const users: AvailableUser[] = [];
      
      // Load admin user
      const storedAdmin = localStorage.getItem('dayflow_user');
      if (storedAdmin) {
        const admin: User = JSON.parse(storedAdmin);
        users.push({
          id: admin.id,
          loginId: admin.loginId,
          name: admin.name,
          role: admin.role as 'ADMIN' | 'EMPLOYEE' | 'HR',
        });
      }

      // Load employees
      const storedEmployees = localStorage.getItem('dayflow_employees');
      if (storedEmployees) {
        const employees: User[] = JSON.parse(storedEmployees);
        employees.forEach((emp) => {
          users.push({
            id: emp.id,
            loginId: emp.loginId,
            name: emp.name,
            role: emp.role as 'ADMIN' | 'EMPLOYEE' | 'HR',
          });
        });
      }

      setAvailableUsers(users);

      // If no users found, we'll show demo mode option
      if (users.length === 0) {
        // Set default demo credentials
        const year = new Date().getFullYear();
        setFormData({
          loginId: selectedRole === 'ADMIN' ? `DAYFAD${year}0001` : `DAYFJD${year}0001`,
          password: DEFAULT_PASSWORD,
        });
      }
    };

    loadUsers();
  }, [selectedRole]);

  // Filter users based on selected role - memoized to prevent infinite loops
  const filteredUsers = React.useMemo(() => {
    return availableUsers.filter((user) => {
      if (selectedRole === 'ADMIN') {
        return user.role === 'ADMIN' || user.role === 'HR';
      }
      return user.role === 'EMPLOYEE';
    });
  }, [availableUsers, selectedRole]);

  // Auto-select first user when role changes or users load
  useEffect(() => {
    if (filteredUsers.length > 0) {
      const firstUser = filteredUsers[0];
      setSelectedUserId(firstUser.id);
      setFormData({
        loginId: firstUser.loginId,
        password: DEFAULT_PASSWORD,
      });
    } else if (availableUsers.length === 0) {
      // Demo mode - generate login ID
      const year = new Date().getFullYear();
      setSelectedUserId('');
      setFormData({
        loginId: selectedRole === 'ADMIN' ? `DAYFAD${year}0001` : `DAYFJD${year}0001`,
        password: DEFAULT_PASSWORD,
      });
    } else {
      // No users for this role
      setSelectedUserId('');
      setFormData({
        loginId: '',
        password: DEFAULT_PASSWORD,
      });
    }
  }, [filteredUsers, availableUsers.length, selectedRole]);

  // Update formData when user selection changes manually
  const handleUserSelect = (userId: string) => {
    setSelectedUserId(userId);
    const user = availableUsers.find((u) => u.id === userId);
    if (user) {
      setFormData({
        loginId: user.loginId,
        password: DEFAULT_PASSWORD,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await signIn({
        loginId: formData.loginId,
        password: formData.password,
      });
      router.push('/dashboard');
    } catch (err) {
      setError('Invalid login credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
          <CardDescription>
            {availableUsers.length > 0 
              ? 'Select your role and user to sign in'
              : 'Sign up first to create your company, or use demo mode'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            {/* Role Selection */}
            <div className="space-y-2">
              <Label>Select Role</Label>
              <Select
                value={selectedRole}
                onValueChange={(value: 'ADMIN' | 'EMPLOYEE') => setSelectedRole(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ADMIN">Admin / HR</SelectItem>
                  <SelectItem value="EMPLOYEE">Employee</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {selectedRole === 'ADMIN' 
                  ? 'Admin/HR can manage all employees and settings'
                  : 'Employees can view their own profile, attendance, and time-off'}
              </p>
            </div>

            {/* User Selection - Only show if there are users */}
            {filteredUsers.length > 0 && (
              <div className="space-y-2">
                <Label>Select User</Label>
                <Select
                  value={selectedUserId}
                  onValueChange={handleUserSelect}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a user" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredUsers.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name} ({user.loginId})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Show message if no users for selected role */}
            {availableUsers.length > 0 && filteredUsers.length === 0 && (
              <div className="bg-yellow-50 text-yellow-700 p-3 rounded-md text-sm">
                No {selectedRole === 'ADMIN' ? 'admin/HR' : 'employee'} users found. 
                {selectedRole === 'ADMIN' 
                  ? ' Please sign up first.' 
                  : ' Employees are auto-generated when an admin signs up.'}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="loginId">Login ID</Label>
              <Input
                id="loginId"
                type="text"
                placeholder="e.g., DAYFJS20260001"
                value={formData.loginId}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, loginId: e.target.value }))
                }
                required
                readOnly={filteredUsers.length > 0}
                className={filteredUsers.length > 0 ? 'bg-gray-100' : ''}
              />
              <p className="text-xs text-muted-foreground">
                Format: [CompanyCode][Initials][Year][Serial]
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
                required
              />
              <p className="text-xs text-muted-foreground">Default: Pass@123</p>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>

            <p className="text-center text-sm text-gray-600">
              Admin/HR?{' '}
              <Link href="/auth/signup" className="text-primary hover:underline">
                Sign Up to create company
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
