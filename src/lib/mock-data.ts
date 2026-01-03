import {
  User,
  EmployeeProfile,
  SalaryInfo,
  AttendanceRecord,
  TimeOffRequest,
  TimeOffBalance,
} from '@/types';

// Generate Login ID format: [CompanyCode][FirstInitial+LastInitial][Year][Serial]
// Example: OIJD20220001
export function generateLoginId(
  companyCode: string,
  firstName: string,
  lastName: string,
  serial: number
): string {
  const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();
  const year = new Date().getFullYear();
  const serialStr = serial.toString().padStart(4, '0');
  return `${companyCode}${initials}${year}${serialStr}`;
}

// Mock employee data generator
export function generateMockEmployees(companyId: string, companyCode: string): User[] {
  const employees: User[] = [
    {
      id: 'emp-001',
      loginId: generateLoginId(companyCode, 'John', 'Smith', 1),
      email: 'john.smith@company.com',
      name: 'John Smith',
      firstName: 'John',
      lastName: 'Smith',
      phone: '+1 234-567-8901',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-01-15T10:00:00Z',
    },
    {
      id: 'emp-002',
      loginId: generateLoginId(companyCode, 'Sarah', 'Johnson', 2),
      email: 'sarah.johnson@company.com',
      name: 'Sarah Johnson',
      firstName: 'Sarah',
      lastName: 'Johnson',
      phone: '+1 234-567-8902',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-02-20T10:00:00Z',
    },
    {
      id: 'emp-003',
      loginId: generateLoginId(companyCode, 'Michael', 'Brown', 3),
      email: 'michael.brown@company.com',
      name: 'Michael Brown',
      firstName: 'Michael',
      lastName: 'Brown',
      phone: '+1 234-567-8903',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-03-10T10:00:00Z',
    },
    {
      id: 'emp-004',
      loginId: generateLoginId(companyCode, 'Emily', 'Davis', 4),
      email: 'emily.davis@company.com',
      name: 'Emily Davis',
      firstName: 'Emily',
      lastName: 'Davis',
      phone: '+1 234-567-8904',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-03-25T10:00:00Z',
    },
    {
      id: 'emp-005',
      loginId: generateLoginId(companyCode, 'Robert', 'Wilson', 5),
      email: 'robert.wilson@company.com',
      name: 'Robert Wilson',
      firstName: 'Robert',
      lastName: 'Wilson',
      phone: '+1 234-567-8905',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-04-05T10:00:00Z',
    },
    {
      id: 'emp-006',
      loginId: generateLoginId(companyCode, 'Lisa', 'Anderson', 6),
      email: 'lisa.anderson@company.com',
      name: 'Lisa Anderson',
      firstName: 'Lisa',
      lastName: 'Anderson',
      phone: '+1 234-567-8906',
      role: 'EMPLOYEE',
      companyId,
      avatar: '',
      createdAt: '2024-04-18T10:00:00Z',
    },
  ];

  return employees;
}

// Profile data for diverse mock profiles
const profileData = [
  {
    jobTitle: 'Senior Software Engineer',
    department: 'Engineering',
    dateOfBirth: '1988-03-15',
    gender: 'Male' as const,
    maritalStatus: 'Married' as const,
    address: '456 Oak Avenue, Apt 12B',
    city: 'San Francisco',
    state: 'CA',
    pincode: '94102',
    emergencyContact: 'Mary Smith',
    emergencyPhone: '+1 415-555-0101',
    bankName: 'Wells Fargo',
    accountNumber: '****8901',
    ifscCode: 'WFBIUS6S',
    panNumber: 'ABJPS1234A',
    aadharNumber: '****-****-5678',
  },
  {
    jobTitle: 'Marketing Manager',
    department: 'Marketing',
    dateOfBirth: '1992-07-22',
    gender: 'Female' as const,
    maritalStatus: 'Single' as const,
    address: '789 Pine Street',
    city: 'New York',
    state: 'NY',
    pincode: '10001',
    emergencyContact: 'Robert Johnson',
    emergencyPhone: '+1 212-555-0202',
    bankName: 'Bank of America',
    accountNumber: '****2345',
    ifscCode: 'BOFAUS3N',
    panNumber: 'CDJPJ5678B',
    aadharNumber: '****-****-9012',
  },
  {
    jobTitle: 'Sales Executive',
    department: 'Sales',
    dateOfBirth: '1990-11-08',
    gender: 'Male' as const,
    maritalStatus: 'Married' as const,
    address: '321 Elm Boulevard',
    city: 'Chicago',
    state: 'IL',
    pincode: '60601',
    emergencyContact: 'Linda Brown',
    emergencyPhone: '+1 312-555-0303',
    bankName: 'JPMorgan Chase',
    accountNumber: '****6789',
    ifscCode: 'CHASUS33',
    panNumber: 'EFGPB9012C',
    aadharNumber: '****-****-3456',
  },
  {
    jobTitle: 'UX Designer',
    department: 'Design',
    dateOfBirth: '1994-05-30',
    gender: 'Female' as const,
    maritalStatus: 'Single' as const,
    address: '654 Maple Drive',
    city: 'Austin',
    state: 'TX',
    pincode: '78701',
    emergencyContact: 'James Davis',
    emergencyPhone: '+1 512-555-0404',
    bankName: 'Citibank',
    accountNumber: '****0123',
    ifscCode: 'CITIUS33',
    panNumber: 'GHIPD3456D',
    aadharNumber: '****-****-7890',
  },
  {
    jobTitle: 'Financial Analyst',
    department: 'Finance',
    dateOfBirth: '1987-09-12',
    gender: 'Male' as const,
    maritalStatus: 'Divorced' as const,
    address: '987 Cedar Lane',
    city: 'Boston',
    state: 'MA',
    pincode: '02101',
    emergencyContact: 'Patricia Wilson',
    emergencyPhone: '+1 617-555-0505',
    bankName: 'Goldman Sachs',
    accountNumber: '****4567',
    ifscCode: 'GOLDS33',
    panNumber: 'IJKPW7890E',
    aadharNumber: '****-****-1234',
  },
  {
    jobTitle: 'HR Coordinator',
    department: 'Human Resources',
    dateOfBirth: '1995-01-25',
    gender: 'Female' as const,
    maritalStatus: 'Single' as const,
    address: '147 Birch Road',
    city: 'Seattle',
    state: 'WA',
    pincode: '98101',
    emergencyContact: 'David Anderson',
    emergencyPhone: '+1 206-555-0606',
    bankName: 'US Bank',
    accountNumber: '****8901',
    ifscCode: 'USBKUS44',
    panNumber: 'KLMPA1234F',
    aadharNumber: '****-****-5678',
  },
];

// Generate mock employee profiles
export function generateMockProfiles(employees: User[]): EmployeeProfile[] {
  return employees.map((emp, index) => {
    const data = profileData[index % profileData.length];
    const managerName = index === 0 ? undefined : employees[0]?.name;
    
    return {
      id: `profile-${emp.id}`,
      userId: emp.id,
      user: emp,
      jobTitle: data.jobTitle,
      department: data.department,
      employeeType: 'Full-time' as const,
      joiningDate: emp.createdAt?.split('T')[0] || '2024-01-01',
      workEmail: emp.email,
      workPhone: emp.phone,
      manager: managerName,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      maritalStatus: data.maritalStatus,
      address: data.address,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      country: 'USA',
      emergencyContact: data.emergencyContact,
      emergencyPhone: data.emergencyPhone,
      bankName: data.bankName,
      accountNumber: data.accountNumber,
      ifscCode: data.ifscCode,
      panNumber: data.panNumber,
      aadharNumber: data.aadharNumber,
    };
  });
}

// Generate mock salary info
export function generateMockSalaryInfo(userId: string, monthlyWage: number = 75000): SalaryInfo {
  const yearlyWage = monthlyWage * 12;
  const basicSalaryPercent = 40;
  const hraPercent = 20;
  const standardAllowance = 5000;
  const performanceBonusPercent = 10;
  const ltaPercent = 5;
  const pfEmployeePercent = 12;
  const pfEmployerPercent = 12;
  const professionalTax = 200;

  const basicSalary = (monthlyWage * basicSalaryPercent) / 100;
  const hra = (basicSalary * hraPercent) / 100;
  const performanceBonus = (monthlyWage * performanceBonusPercent) / 100;
  const lta = (monthlyWage * ltaPercent) / 100;

  const componentsSum = basicSalary + hra + standardAllowance + performanceBonus + lta;
  const fixedAllowance = monthlyWage - componentsSum;

  const pfEmployee = (basicSalary * pfEmployeePercent) / 100;
  const pfEmployer = (basicSalary * pfEmployerPercent) / 100;
  const totalDeductions = pfEmployee + professionalTax;
  const grossSalary = monthlyWage;
  const netSalary = grossSalary - totalDeductions;

  return {
    id: `salary-${userId}`,
    userId,
    monthlyWage,
    yearlyWage,
    workingDaysPerWeek: 5,
    breakTimeMinutes: 60,
    basicSalaryPercent,
    hraPercent,
    standardAllowance,
    performanceBonusPercent,
    ltaPercent,
    basicSalary,
    hra,
    performanceBonus,
    lta,
    fixedAllowance,
    pfEmployeePercent,
    pfEmployerPercent,
    professionalTax,
    pfEmployee,
    pfEmployer,
    grossSalary,
    totalDeductions,
    netSalary,
  };
}

// Generate mock attendance records
// Ensures realistic attendance with some employees checked in today
export function generateMockAttendance(userId: string, month: number, year: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  // Determine if this user should be present today (employees 3-6 are present, 1-2 are on leave)
  const empNum = parseInt(userId.replace('emp-', '')) || 0;
  const shouldBePresentToday = empNum > 2; // emp-003 onwards are present

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day);
    const dateStr = date.toISOString().split('T')[0];
    const dayOfWeek = date.getDay();

    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    // Only generate records for past and current date
    if (date > today) continue;

    // For today, use the shouldBePresentToday flag
    const isToday = dateStr === todayStr;
    const isPresent = isToday ? shouldBePresentToday : Math.random() > 0.1;
    
    const checkInHour = 9 + Math.floor(Math.random() * 2);
    const checkInMinute = Math.floor(Math.random() * 60);
    const workHoursBase = 8 + Math.random() * 2;

    // For today, only show check-in (not checked out yet)
    const hasCheckedOut = isToday ? false : isPresent;

    records.push({
      id: `att-${userId}-${year}-${month}-${day}`,
      userId,
      date: dateStr,
      checkIn: isPresent ? `${checkInHour.toString().padStart(2, '0')}:${checkInMinute.toString().padStart(2, '0')}` : undefined,
      checkOut: hasCheckedOut ? `${(checkInHour + 8 + Math.floor(Math.random() * 2)).toString().padStart(2, '0')}:${checkInMinute.toString().padStart(2, '0')}` : undefined,
      workHours: hasCheckedOut ? parseFloat(workHoursBase.toFixed(2)) : 0,
      extraHours: hasCheckedOut && workHoursBase > 8 ? parseFloat((workHoursBase - 8).toFixed(2)) : 0,
      status: isPresent ? 'Present' : 'Absent',
    });
  }

  return records;
}

// Generate mock time off requests with realistic data
// Ensures some employees have approved leave covering today for demo
export function generateMockTimeOffRequests(employees: User[]): TimeOffRequest[] {
  const requests: TimeOffRequest[] = [];
  const types: ('Paid' | 'Sick' | 'Unpaid')[] = ['Paid', 'Sick', 'Unpaid'];
  const today = new Date();

  employees.forEach((emp, empIndex) => {
    // First 2 employees get approved time off covering today (for demo)
    if (empIndex < 2) {
      const startDate = new Date(today);
      startDate.setDate(startDate.getDate() - 1); // Started yesterday
      const endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 2); // Ends in 2 days

      requests.push({
        id: `timeoff-${emp.id}-current`,
        userId: emp.id,
        user: emp,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        timeOffType: 'Paid',
        allocation: 4,
        status: 'Approved',
        createdAt: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      });
    }

    // Add some past and future requests for variety
    const numRequests = Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i < numRequests; i++) {
      const isPast = Math.random() > 0.5;
      const startDate = new Date(today);
      startDate.setDate(startDate.getDate() + (isPast ? -30 - Math.floor(Math.random() * 30) : 10 + Math.floor(Math.random() * 30)));
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 5) + 1);

      const allocation = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const status = isPast ? 'Approved' : (['Pending', 'Approved', 'Rejected'][Math.floor(Math.random() * 3)] as 'Pending' | 'Approved' | 'Rejected');

      requests.push({
        id: `timeoff-${emp.id}-${i}`,
        userId: emp.id,
        user: emp,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        timeOffType: types[Math.floor(Math.random() * types.length)],
        allocation,
        status,
        createdAt: new Date(startDate.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(startDate.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      });
    }
  });

  return requests;
}

// Generate mock time off balance
export function generateMockTimeOffBalance(userId: string): TimeOffBalance {
  return {
    userId,
    paidTimeOff: 15,
    sickTimeOff: 10,
    usedPaidTimeOff: Math.floor(Math.random() * 5),
    usedSickTimeOff: Math.floor(Math.random() * 3),
  };
}
