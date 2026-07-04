import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Employee, LeaveRequest, AttendanceRecord, User, Payslip, AppNotification } from '../types';
import { generateMockEmployees, generateMockLeaves, generateMockAttendance, generateMockPayslips, generateMockNotifications } from '../lib/mock-data';

interface AppState {
  currentUser: User | null;
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  attendance: AttendanceRecord[];
  payslips: Payslip[];
  notifications: AppNotification[];
  
  // Actions
  login: (role: 'admin' | 'employee') => void;
  logout: () => void;
  updateProfile: (updatedUser: Partial<Employee>) => void;
  
  // Employee Actions
  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  
  // Leave Actions
  applyLeave: (leave: Omit<LeaveRequest, 'id' | 'status' | 'appliedOn' | 'employeeName'>) => { success: boolean; error?: string };
  updateLeaveStatus: (id: string, status: 'approved' | 'rejected') => void;
  
  // Attendance Actions
  checkIn: (dateStr?: string) => { success: boolean; error?: string };
  checkOut: (dateStr?: string) => { success: boolean; error?: string };
  
  // Notification Actions
  addNotification: (notif: Omit<AppNotification, 'id' | 'date' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  deleteNotification: (id: string) => void;
  
  // Reset Data (for hackathon demo reset)
  resetData: () => void;
}

const initialEmployees = generateMockEmployees(30);
const initialLeaves = generateMockLeaves(initialEmployees);
const initialAttendance = generateMockAttendance(initialEmployees);
const initialPayslips = generateMockPayslips(initialEmployees);
const initialNotifications = generateMockNotifications();

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      employees: initialEmployees,
      leaveRequests: initialLeaves,
      attendance: initialAttendance,
      payslips: initialPayslips,
      notifications: initialNotifications,
      
      login: (role) => {
        if (role === 'admin') {
          set({ currentUser: { id: 'admin-1', name: 'Admin User', email: 'admin@hrnova.com', role: 'admin' } });
        } else {
          const emp = get().employees[1] || get().employees[0];
          set({ currentUser: { id: emp.id, name: emp.name, email: emp.email, role: 'employee', avatar: emp.avatar } });
        }
      },
      
      logout: () => set({ currentUser: null }),
      
      updateProfile: (updatedFields) => {
        const state = get();
        if (!state.currentUser || state.currentUser.role === 'admin') return;
        
        set((state) => {
          const newEmployees = state.employees.map(emp => 
            emp.id === state.currentUser!.id ? { ...emp, ...updatedFields } : emp
          );
          return {
            employees: newEmployees,
            currentUser: { ...state.currentUser, ...updatedFields } as User
          };
        });
      },
      
      addEmployee: (emp) => set((state) => ({
        employees: [{ ...emp, id: `EMP-${Date.now()}` }, ...state.employees]
      })),
      
      updateEmployee: (id, updatedFields) => set((state) => ({
        employees: state.employees.map(emp => emp.id === id ? { ...emp, ...updatedFields } : emp)
      })),
      
      deleteEmployee: (id) => set((state) => ({
        employees: state.employees.filter(emp => emp.id !== id)
      })),
      
      applyLeave: (leave) => {
        const state = get();
        const currentUser = state.currentUser;
        if (!currentUser) return { success: false, error: 'Not logged in' };
        
        // Date validation
        const start = new Date(leave.startDate).getTime();
        const end = new Date(leave.endDate).getTime();
        if (end < start) {
          return { success: false, error: 'End date cannot be before start date' };
        }
        
        // Overlap validation
        const myLeaves = state.leaveRequests.filter(l => l.employeeId === currentUser.id && l.status !== 'rejected');
        const isOverlapping = myLeaves.some(l => {
          const lStart = new Date(l.startDate).getTime();
          const lEnd = new Date(l.endDate).getTime();
          return (start >= lStart && start <= lEnd) || (end >= lStart && end <= lEnd) || (start <= lStart && end >= lEnd);
        });
        
        if (isOverlapping) {
          return { success: false, error: 'You already have a leave request during this period' };
        }
        
        const newLeave: LeaveRequest = {
          ...leave,
          id: `LR-${Date.now()}`,
          employeeName: currentUser.name,
          status: 'pending',
          appliedOn: new Date().toISOString(),
        };
        
        set({ leaveRequests: [newLeave, ...state.leaveRequests] });
        
        // Notify admin
        get().addNotification({
          userId: 'admin-1', // Admin
          title: 'New Leave Request',
          message: `${currentUser.name} has requested ${leave.type} leave from ${leave.startDate} to ${leave.endDate}.`,
          type: 'leave'
        });
        
        return { success: true };
      },
      
      updateLeaveStatus: (id, status) => {
        set((state) => {
          const leave = state.leaveRequests.find(l => l.id === id);
          if (!leave) return state;

          const newNotifications = [...state.notifications];
          
          // Generate notification
          newNotifications.unshift({
            id: `NOTIF-${Date.now()}`,
            userId: leave.employeeId,
            title: `Leave ${status.charAt(0).toUpperCase() + status.slice(1)}`,
            message: `Your ${leave.type} leave request has been ${status}.`,
            type: 'leave',
            read: false,
            date: new Date().toISOString()
          });

          // Deduct balance if approved
          let newEmployees = state.employees;
          if (status === 'approved') {
            const days = Math.ceil((new Date(leave.endDate).getTime() - new Date(leave.startDate).getTime()) / (1000 * 3600 * 24)) + 1;
            newEmployees = state.employees.map(emp => {
              if (emp.id === leave.employeeId) {
                const currentBalance = emp.leaveBalances[leave.type] || 0;
                return {
                  ...emp,
                  leaveBalances: {
                    ...emp.leaveBalances,
                    [leave.type]: Math.max(0, currentBalance - days)
                  }
                };
              }
              return emp;
            });
          }
          
          return {
            leaveRequests: state.leaveRequests.map(lr => lr.id === id ? { ...lr, status } : lr),
            notifications: newNotifications,
            employees: newEmployees
          };
        });
      },
      
      checkIn: (dateStr?: string) => {
        const state = get();
        const currentUser = state.currentUser;
        if (!currentUser) return { success: false, error: 'Not logged in' };
        
        const targetDate = dateStr || new Date().toISOString().split('T')[0];
        const existingRecord = state.attendance.find(a => a.employeeId === currentUser.id && a.date === targetDate);
        
        if (existingRecord) {
          if (existingRecord.checkIn) return { success: false, error: `Already checked in for ${targetDate}` };
        }
        
        const now = new Date();
        const timePart = now.toISOString().split('T')[1];
        const checkInIso = `${targetDate}T${timePart}`;
        
        const newRecord: AttendanceRecord = {
          id: `ATT-${Date.now()}`,
          employeeId: currentUser.id,
          date: targetDate,
          checkIn: checkInIso,
          checkOut: null,
          workingHours: null,
          status: 'present'
        };
        
        set({ attendance: [newRecord, ...state.attendance] });
        return { success: true };
      },
      
      checkOut: (dateStr?: string) => {
        const state = get();
        const currentUser = state.currentUser;
        if (!currentUser) return { success: false, error: 'Not logged in' };
        
        const targetDate = dateStr || new Date().toISOString().split('T')[0];
        const existingRecord = state.attendance.find(a => a.employeeId === currentUser.id && a.date === targetDate);
        
        if (!existingRecord || !existingRecord.checkIn) {
          return { success: false, error: `You must check in first for ${targetDate}` };
        }
        
        if (existingRecord.checkOut) {
          return { success: false, error: `Already checked out for ${targetDate}` };
        }
        
        const now = new Date();
        const timePart = now.toISOString().split('T')[1];
        const checkOutTime = `${targetDate}T${timePart}`;
        
        const inTime = new Date(existingRecord.checkIn).getTime();
        const outTime = new Date(checkOutTime).getTime();
        const diff = outTime - inTime;
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const workingHours = `${h}h ${m}m`;
        
        set((state) => ({
          attendance: state.attendance.map(a => 
            (a.employeeId === currentUser.id && a.date === targetDate) 
              ? { ...a, checkOut: checkOutTime, workingHours } 
              : a
          )
        }));
        
        return { success: true };
      },
      
      addNotification: (notif) => set((state) => ({
        notifications: [
          { ...notif, id: `NOTIF-${Date.now()}`, date: new Date().toISOString(), read: false },
          ...state.notifications
        ]
      })),
      
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      
      markAllNotificationsRead: (userId) => set((state) => ({
        notifications: state.notifications.map(n => 
          (n.userId === userId || n.userId === 'all') ? { ...n, read: true } : n
        )
      })),

      deleteNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
      
      resetData: () => set({
        currentUser: null,
        employees: generateMockEmployees(30),
        leaveRequests: generateMockLeaves(generateMockEmployees(30)),
        attendance: generateMockAttendance(generateMockEmployees(30)),
        payslips: generateMockPayslips(generateMockEmployees(30)),
        notifications: generateMockNotifications()
      })
    }),
    {
      name: 'hr-nova-storage'
    }
  )
);
