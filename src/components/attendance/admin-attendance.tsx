'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/context/data-context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function AdminAttendance() {
  const { employees, getAttendanceByDate } = useData();

  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today.toISOString().split('T')[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const attendance = useMemo(() => {
    return getAttendanceByDate(selectedDate);
  }, [selectedDate, getAttendanceByDate]);

  // Combine employees with their attendance records
  const employeeAttendance = useMemo(() => {
    const filteredEmployees = employees.filter((emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filteredEmployees.map((emp) => {
      const record = attendance.find((a) => a.userId === emp.id);
      return {
        employee: emp,
        checkIn: record?.checkIn || '-',
        checkOut: record?.checkOut || '-',
        workHours: record?.workHours || 0,
        extraHours: record?.extraHours || 0,
        status: record?.status || 'Absent',
      };
    });
  }, [employees, attendance, searchQuery]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handlePrevDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 1);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 1);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-muted-foreground">View attendance for all employees</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrevDay}>
            ←
          </Button>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-40"
          />
          <Button variant="outline" size="icon" onClick={handleNextDay}>
            →
          </Button>
          <span className="text-sm text-muted-foreground ml-2">
            {formatDate(selectedDate)}
          </span>
        </div>

        <Input
          placeholder="Search employee..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64"
        />
      </div>

      {/* Attendance Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Work Hours</TableHead>
                <TableHead>Extra Hours</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeeAttendance.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No employees found
                  </TableCell>
                </TableRow>
              ) : (
                employeeAttendance.map(({ employee, checkIn, checkOut, workHours, extraHours }) => (
                  <TableRow key={employee.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={employee.avatar} alt={employee.name} />
                          <AvatarFallback className="text-xs">
                            {getInitials(employee.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{employee.name}</div>
                          <div className="text-xs text-muted-foreground">{employee.loginId}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{checkIn}</TableCell>
                    <TableCell>{checkOut}</TableCell>
                    <TableCell>{workHours > 0 ? `${workHours}h` : '-'}</TableCell>
                    <TableCell className={extraHours > 0 ? 'text-green-600' : ''}>
                      {extraHours > 0 ? `+${extraHours}h` : '-'}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
