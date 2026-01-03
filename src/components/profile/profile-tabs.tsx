'use client';

import { useState } from 'react';
import { EmployeeProfile, SalaryInfo } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResumeTab } from './resume-tab';
import { PrivateInfoTab } from './private-info-tab';
import { SalaryInfoTab } from './salary-info-tab';
import { SecurityTab } from './security-tab';

interface ProfileTabsProps {
  userId: string;
  profile?: EmployeeProfile;
  salaryInfo?: SalaryInfo;
  isEditable: boolean;
  isAdmin: boolean;
  onProfileUpdate?: (data: Partial<EmployeeProfile>) => void;
}

export function ProfileTabs({
  userId,
  profile,
  salaryInfo,
  isEditable,
  isAdmin,
  onProfileUpdate,
}: ProfileTabsProps) {
  const [activeTab, setActiveTab] = useState('resume');

  const handleProfileSave = (data: Partial<EmployeeProfile>) => {
    if (onProfileUpdate) {
      onProfileUpdate(data);
    }
    // For now, just log to console - this would be saved to backend
    console.log('Saving profile data:', data);
  };

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="resume">Resume</TabsTrigger>
        <TabsTrigger value="private">Private Info</TabsTrigger>
        <TabsTrigger value="salary">Salary Info</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>

      <TabsContent value="resume" className="mt-6">
        <ResumeTab 
          profile={profile} 
          isEditable={true}
          onSave={handleProfileSave}
        />
      </TabsContent>

      <TabsContent value="private" className="mt-6">
        <PrivateInfoTab 
          profile={profile} 
          isEditable={true}
          onSave={handleProfileSave}
        />
      </TabsContent>

      <TabsContent value="salary" className="mt-6">
        <SalaryInfoTab
          userId={userId}
          salaryInfo={salaryInfo}
          isEditable={isEditable && isAdmin}
        />
      </TabsContent>

      <TabsContent value="security" className="mt-6">
        <SecurityTab userId={userId} />
      </TabsContent>
    </Tabs>
  );
}
