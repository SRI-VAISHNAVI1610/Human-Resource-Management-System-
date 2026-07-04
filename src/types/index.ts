export type Role = 'admin' | 'employee';
export type Status = 'active' | 'inactive' | 'on_leave';
export type LeaveType = 'paid' | 'sick' | 'unpaid';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type AttendanceStatus = 'present' | 'absent' | 'half_day' | 'leave';
export type NotificationType = 'leave' | 'payroll' | 'attendance' | 'announcement' | 'system';
export type EmploymentStatus = 'full_time' | 'part_time' | 'contract' | 'probation';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadDate: string;
}

export interface LeaveBalances {
  paid: number;
  sick: number;
  unpaid: number;
}

export interface Employee extends User {
  employeeId: string;
  department: string;
  designation: string;
  joiningDate: string;
  salary: number;
  phone: string;
  address: string;
  emergencyContact: string;
  status: Status;
  documents?: Document[];
  
  // Phase 3 additions
  employmentStatus: EmploymentStatus;
  employmentType: string; // e.g. "On-site", "Remote", "Hybrid"
  manager: string; // manager name or ID
  skills: string[];
  bloodGroup: string;
  leaveBalances: LeaveBalances;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string | null; // ISO string
  checkOut: string | null; // ISO string
  workingHours?: string | null;
  status: AttendanceStatus;
}

export interface Payslip {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  bonuses: number;
  deductions: number;
  tax: number; // Phase 3
  pf: number; // Phase 3
  netSalary: number;
  status: 'paid' | 'pending';
}

export interface AppNotification {
  id: string;
  userId: string; // 'all' for broadcasts
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  date: string;
}
