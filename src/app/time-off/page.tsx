'use client';

import { useAuth } from '@/context/auth-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { EmployeeTimeOff } from '@/components/time-off/employee-time-off';
import { AdminTimeOff } from '@/components/time-off/admin-time-off';

export default function TimeOffPage() {
  const { user } = useAuth();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';

  return (
    <DashboardLayout>
      {isAdmin ? <AdminTimeOff /> : <EmployeeTimeOff />}
    </DashboardLayout>
  );
}
