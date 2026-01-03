'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Header() {
  const { user, company, signOut, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'HR';

  // Determine active tab from pathname
  const getActiveTab = () => {
    if (pathname.startsWith('/attendance')) return 'attendance';
    if (pathname.startsWith('/time-off')) return 'time-off';
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/employees')) return 'employees';
    return 'employees';
  };

  const handleTabChange = (value: string) => {
    switch (value) {
      case 'employees':
        router.push('/dashboard');
        break;
      case 'attendance':
        router.push('/attendance');
        break;
      case 'time-off':
        router.push('/time-off');
        break;
    }
  };

  const handleSignOut = () => {
    signOut();
    router.push('/auth/signin');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Left: Company Logo */}
        <div className="flex items-center gap-3">
          {company?.logo ? (
            <img
              src={company.logo}
              alt={company.name}
              className="h-8 w-8 object-contain rounded"
            />
          ) : (
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              {company?.name?.[0] || 'D'}
            </div>
          )}
          <span className="font-semibold text-lg hidden sm:inline-block">
            {company?.name || 'Dayflow'}
          </span>
        </div>

        {/* Center: Navigation Tabs */}
        <Tabs value={getActiveTab()} onValueChange={handleTabChange} className="hidden md:block">
          <TabsList>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="time-off">Time Off</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Mobile Navigation */}
        <nav className="flex gap-4 md:hidden">
          <Link
            href="/dashboard"
            className={`text-sm ${pathname.startsWith('/dashboard') ? 'font-semibold' : 'text-muted-foreground'}`}
          >
            Employees
          </Link>
          <Link
            href="/attendance"
            className={`text-sm ${pathname.startsWith('/attendance') ? 'font-semibold' : 'text-muted-foreground'}`}
          >
            Attendance
          </Link>
          <Link
            href="/time-off"
            className={`text-sm ${pathname.startsWith('/time-off') ? 'font-semibold' : 'text-muted-foreground'}`}
          >
            Time Off
          </Link>
        </nav>

        {/* Right: Profile Avatar Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 outline-none">
              <Avatar className="h-8 w-8 cursor-pointer">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{getInitials(user?.name || 'User')}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.role}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/profile')}>
              My Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
