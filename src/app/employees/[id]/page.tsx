'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useData } from '@/context/data-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Plane } from 'lucide-react';

interface EmployeeProfilePageProps {
  params: Promise<{ id: string }>;
}

export default function EmployeeProfilePage({ params }: EmployeeProfilePageProps) {
  const { id } = use(params);
  const { user } = useAuth();
  const { getEmployee, getProfile, getTodayAttendance, timeOffRequests, attendance } = useData();
  const router = useRouter();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';
  const employee = getEmployee(id);
  const profile = getProfile(id);
  const todayAttendance = employee ? getTodayAttendance(employee.id) : undefined;

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Employee not found</p>
          <Button className="mt-4" onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  // Only Admin/HR can view other employees' profiles
  if (!isAdmin && employee.id !== user?.id) {
    router.push('/profile');
    return null;
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Get work status matching the dashboard logic
  const getWorkStatus = () => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if employee is on approved leave today
    const isOnLeave = timeOffRequests.some((request) => {
      if (request.userId !== employee.id) return false;
      if (request.status !== 'Approved') return false;
      const startDate = new Date(request.startDate);
      const endDate = new Date(request.endDate);
      const todayDate = new Date(today);
      return todayDate >= startDate && todayDate <= endDate;
    });
    
    if (isOnLeave) return 'on-leave';
    
    // Check attendance
    const attendanceRecord = attendance.find(
      (a) => a.userId === employee.id && a.date === today
    );
    
    if (attendanceRecord?.checkIn) return 'present';
    
    return 'absent';
  };

  const workStatus = getWorkStatus();

  const getStatusBadge = () => {
    switch (workStatus) {
      case 'present':
        return { label: 'Present', color: 'bg-green-100 text-green-700', icon: null };
      case 'on-leave':
        return { label: 'On Leave', color: 'bg-blue-100 text-blue-700', icon: <Plane className="h-3 w-3 mr-1" /> };
      case 'absent':
      default:
        return { label: 'Absent', color: 'bg-yellow-100 text-yellow-700', icon: null };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => router.push('/dashboard')} className="mb-2">
          ← Back to Employees
        </Button>

        {/* Basic Employee Info Card */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar and Name */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={employee.avatar} alt={employee.name} />
                <AvatarFallback className="text-xl">{getInitials(employee.name)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{employee.name}</h2>
                <p className="text-muted-foreground">{profile?.jobTitle || 'Employee'}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">{employee.role}</Badge>
                  <Badge className={statusBadge.color}>
                    {statusBadge.icon}
                    {statusBadge.label}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Basic Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Login ID</Label>
                <p className="font-medium">{employee.loginId}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Email</Label>
                <p className="font-medium">{employee.email}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Phone</Label>
                <p className="font-medium">{employee.phone}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Department</Label>
                <p className="font-medium">{profile?.department || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Employee Type</Label>
                <p className="font-medium">{profile?.employeeType || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-muted-foreground text-xs">Joining Date</Label>
                <p className="font-medium">{profile?.joiningDate || 'N/A'}</p>
              </div>
            </div>

            {/* Today's Attendance */}
            {todayAttendance && (
              <div className="pt-4 border-t">
                <h3 className="font-semibold mb-3">Today&apos;s Attendance</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-xs">Check In</Label>
                    <p className="font-medium">{todayAttendance.checkIn || '-'}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-xs">Check Out</Label>
                    <p className="font-medium">{todayAttendance.checkOut || '-'}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-xs">Work Hours</Label>
                    <p className="font-medium">{todayAttendance.workHours > 0 ? `${todayAttendance.workHours}h` : '-'}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-xs">Extra Hours</Label>
                    <p className="font-medium text-green-600">
                      {todayAttendance.extraHours > 0 ? `+${todayAttendance.extraHours}h` : '-'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
