// User Roles
export type UserRole = 'ADMIN' | 'HR' | 'EMPLOYEE';

// User type
export interface User {
  id: string;
  loginId: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
  companyId: string;
  avatar?: string;
  createdAt: string;
}

// Company type
export interface Company {
  id: string;
  name: string;
  code: string;
  logo?: string;
  createdAt: string;
}

// Employee profile data
export interface EmployeeProfile {
  id: string;
  userId: string;
  user: User;
  // Resume Info
  jobTitle: string;
  department: string;
  employeeType: 'Full-time' | 'Part-time' | 'Contract';
  joiningDate: string;
  workEmail: string;
  workPhone?: string;
  manager?: string;
  // Private Info
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  emergencyContact: string;
  emergencyPhone: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  panNumber: string;
  aadharNumber: string;
}

// Salary Info
export interface SalaryInfo {
  id: string;
  userId: string;
  monthlyWage: number;
  yearlyWage: number;
  workingDaysPerWeek: number;
  breakTimeMinutes: number;
  // Salary Components (percentages)
  basicSalaryPercent: number;
  hraPercent: number;
  standardAllowance: number;
  performanceBonusPercent: number;
  ltaPercent: number;
  // Calculated values
  basicSalary: number;
  hra: number;
  performanceBonus: number;
  lta: number;
  fixedAllowance: number;
  // Deductions
  pfEmployeePercent: number;
  pfEmployerPercent: number;
  professionalTax: number;
  pfEmployee: number;
  pfEmployer: number;
  // Net values
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
}

// Attendance
export interface AttendanceRecord {
  id: string;
  userId: string;
  user?: User;
  date: string;
  checkIn?: string;
  checkOut?: string;
  workHours: number;
  extraHours: number;
  status: 'Present' | 'Absent' | 'Leave' | 'Half-day';
}

// Time Off
export type TimeOffType = 'Paid' | 'Sick' | 'Unpaid';
export type TimeOffStatus = 'Pending' | 'Approved' | 'Rejected';

export interface TimeOffRequest {
  id: string;
  userId: string;
  user?: User;
  startDate: string;
  endDate: string;
  timeOffType: TimeOffType;
  allocation: number;
  attachment?: string;
  reason?: string;
  status: TimeOffStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TimeOffBalance {
  userId: string;
  paidTimeOff: number;
  sickTimeOff: number;
  usedPaidTimeOff: number;
  usedSickTimeOff: number;
}

// Auth Context
export interface AuthState {
  user: User | null;
  company: Company | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface SignUpData {
  companyName: string;
  companyLogo?: File;
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface SignInData {
  loginId: string;
  password: string;
}
