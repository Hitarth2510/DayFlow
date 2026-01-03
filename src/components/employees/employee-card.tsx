'use client';

import { User } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plane } from 'lucide-react';

export type WorkStatus = 'present' | 'on-leave' | 'absent';

interface EmployeeCardProps {
  employee: User;
  workStatus: WorkStatus;
  onClick: () => void;
}

export function EmployeeCard({ employee, workStatus, onClick }: EmployeeCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusText = () => {
    switch (workStatus) {
      case 'present':
        return 'Present in office';
      case 'on-leave':
        return 'On leave';
      case 'absent':
      default:
        return 'Absent';
    }
  };

  // Render status indicator based on work status
  const renderStatusIndicator = () => {
    switch (workStatus) {
      case 'present':
        // Green dot for present
        return (
          <span
            className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-white"
            title={getStatusText()}
          />
        );
      case 'on-leave':
        // Airplane icon for on leave
        return (
          <span
            className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center"
            title={getStatusText()}
          >
            <Plane className="h-3 w-3 text-white" />
          </span>
        );
      case 'absent':
      default:
        // Yellow dot for absent
        return (
          <span
            className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-yellow-400 border-2 border-white"
            title={getStatusText()}
          />
        );
    }
  };

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative">
            <Avatar className="h-16 w-16">
              <AvatarImage src={employee.avatar} alt={employee.name} />
              <AvatarFallback className="text-lg">
                {getInitials(employee.name)}
              </AvatarFallback>
            </Avatar>
            {/* Work Status Indicator - Top Right Corner */}
            {renderStatusIndicator()}
          </div>
          <div>
            <h3 className="font-medium text-sm">{employee.name}</h3>
            <p className="text-xs text-muted-foreground">{employee.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
