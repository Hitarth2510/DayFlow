'use client';

import { useState, useEffect } from 'react';
import { EmployeeProfile } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ResumeTabProps {
  profile?: EmployeeProfile;
  isEditable?: boolean;
  onSave?: (data: Partial<EmployeeProfile>) => void;
}

export function ResumeTab({ profile, isEditable = true, onSave }: ResumeTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    jobTitle: '',
    department: '',
    employeeType: 'Full-time' as 'Full-time' | 'Part-time' | 'Contract',
    joiningDate: '',
    workEmail: '',
    workPhone: '',
    manager: '',
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        jobTitle: profile.jobTitle || '',
        department: profile.department || '',
        employeeType: profile.employeeType || 'Full-time',
        joiningDate: profile.joiningDate || '',
        workEmail: profile.workEmail || '',
        workPhone: profile.workPhone || '',
        manager: profile.manager || '',
      });
    }
  }, [profile]);

  if (!profile) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No resume information available
      </div>
    );
  }

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        jobTitle: profile.jobTitle || '',
        department: profile.department || '',
        employeeType: profile.employeeType || 'Full-time',
        joiningDate: profile.joiningDate || '',
        workEmail: profile.workEmail || '',
        workPhone: profile.workPhone || '',
        manager: profile.manager || '',
      });
    }
    setIsEditing(false);
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Work Information</CardTitle>
          {isEditable && !isEditing && (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          )}
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Job Title</Label>
            <Input
              value={formData.jobTitle}
              onChange={(e) => setFormData((prev) => ({ ...prev, jobTitle: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div className="space-y-2">
            <Label>Department</Label>
            <Input
              value={formData.department}
              onChange={(e) => setFormData((prev) => ({ ...prev, department: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div className="space-y-2">
            <Label>Employee Type</Label>
            {isEditing ? (
              <Select
                value={formData.employeeType}
                onValueChange={(value: 'Full-time' | 'Part-time' | 'Contract') =>
                  setFormData((prev) => ({ ...prev, employeeType: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Input value={formData.employeeType} disabled />
            )}
          </div>
          <div className="space-y-2">
            <Label>Joining Date</Label>
            <Input
              type={isEditing ? 'date' : 'text'}
              value={formData.joiningDate}
              onChange={(e) => setFormData((prev) => ({ ...prev, joiningDate: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div className="space-y-2">
            <Label>Work Email</Label>
            <Input
              type="email"
              value={formData.workEmail}
              onChange={(e) => setFormData((prev) => ({ ...prev, workEmail: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div className="space-y-2">
            <Label>Work Phone</Label>
            <Input
              value={formData.workPhone}
              onChange={(e) => setFormData((prev) => ({ ...prev, workPhone: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div className="space-y-2">
            <Label>Manager</Label>
            <Input
              value={formData.manager}
              onChange={(e) => setFormData((prev) => ({ ...prev, manager: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
        </CardContent>
        {isEditing && (
          <div className="flex justify-end gap-2 p-6 pt-0">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
