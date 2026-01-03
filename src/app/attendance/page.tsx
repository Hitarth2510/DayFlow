'use client';

import { useAuth } from '@/context/auth-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { EmployeeAttendance } from '@/components/attendance/employee-attendance';
import { AdminAttendance } from '@/components/attendance/admin-attendance';

export default function AttendancePage() {
  const { user } = useAuth();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';

  return (
    <DashboardLayout>
      {isAdmin ? <AdminAttendance /> : <EmployeeAttendance />}
    </DashboardLayout>
  );
}
