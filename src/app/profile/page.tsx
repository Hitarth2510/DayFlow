'use client';

import { useAuth } from '@/context/auth-context';
import { useData } from '@/context/data-context';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { ProfileTabs } from '@/components/profile/profile-tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function MyProfilePage() {
  const { user } = useAuth();
  const { getProfile, getSalaryInfo, profiles } = useData();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';
  const profile = user ? getProfile(user.id) : undefined;
  const salaryInfo = user ? getSalaryInfo(user.id) : undefined;

  if (!user) {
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="text-lg">{getInitials(user.name)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-muted-foreground">
              {user.role} · {user.loginId}
            </p>
            {profile && (
              <p className="text-sm text-muted-foreground">
                {profile.jobTitle} · {profile.department}
              </p>
            )}
          </div>
        </div>

        <ProfileTabs
          userId={user.id}
          profile={profile}
          salaryInfo={salaryInfo}
          isEditable={isAdmin}
          isAdmin={isAdmin}
        />
      </div>
    </DashboardLayout>
  );
}
