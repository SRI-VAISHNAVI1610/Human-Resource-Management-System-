import type { Employee, LeaveRequest, AttendanceRecord, Payslip, AppNotification, Document, EmploymentStatus } from '../types';

const departments = ['Engineering', 'Design', 'HR', 'Marketing', 'Sales', 'Finance'];
const designations = ['Software Engineer', 'Senior Engineer', 'UI/UX Designer', 'HR Manager', 'Marketing Specialist', 'Sales Executive', 'Accountant'];
const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas'];
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const allSkills = ['React', 'TypeScript', 'Node.js', 'Figma', 'SEO', 'Salesforce', 'Excel', 'Python', 'Go', 'AWS', 'Docker', 'Kubernetes', 'Jira', 'Agile'];
const employmentTypes = ['On-site', 'Remote', 'Hybrid'];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomItems<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateName(): string {
  return `${getRandomItem(firstNames)} ${getRandomItem(lastNames)}`;
}

export function generateMockEmployees(count: number): Employee[] {
  return Array.from({ length: count }, (_, i) => {
    const name = generateName();
    const isLeaver = Math.random() > 0.9;
    
    const mockDocuments: Document[] = [
      { id: `doc-${Date.now()}-1`, name: 'Offer Letter.pdf', type: 'PDF', url: '#', uploadDate: new Date(Date.now() - 30000000000).toISOString() },
      { id: `doc-${Date.now()}-2`, name: 'ID Proof.pdf', type: 'PDF', url: '#', uploadDate: new Date(Date.now() - 29000000000).toISOString() },
    ];

    const employmentStatus: EmploymentStatus = isLeaver ? 'probation' : (Math.random() > 0.8 ? 'contract' : 'full_time');

    return {
      id: `EMP-${1000 + i}`,
      employeeId: `EMP-${1000 + i}`,
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@hrnova.com`,
      role: i === 0 ? 'admin' : 'employee',
      department: getRandomItem(departments),
      designation: getRandomItem(designations),
      joiningDate: new Date(Date.now() - Math.random() * 100000000000).toISOString().split('T')[0],
      salary: 50000 + Math.floor(Math.random() * 100000),
      phone: `+1 ${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      address: `${Math.floor(1 + Math.random() * 999)} Main St, Cityville, State`,
      emergencyContact: `+1 ${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      status: isLeaver ? 'inactive' : (Math.random() > 0.1 ? 'active' : 'on_leave'),
      avatar: `https://i.pravatar.cc/150?u=${1000 + i}`,
      documents: mockDocuments,
      employmentStatus,
      employmentType: getRandomItem(employmentTypes),
      manager: `EMP-${1000 + Math.floor(Math.random() * 10)}`, // Assign a random manager ID from top 10
      skills: getRandomItems(allSkills, Math.floor(Math.random() * 4) + 2),
      bloodGroup: getRandomItem(bloodGroups),
      leaveBalances: {
        paid: Math.floor(Math.random() * 15) + 5,
        sick: Math.floor(Math.random() * 10) + 2,
        unpaid: Math.floor(Math.random() * 5)
      }
    };
  });
}

export function generateMockLeaves(employees: Employee[]): LeaveRequest[] {
  const leaves: LeaveRequest[] = [];
  employees.forEach(emp => {
    if (Math.random() > 0.5) {
      leaves.push({
        id: `LR-${Math.floor(Math.random() * 100000)}`,
        employeeId: emp.id,
        employeeName: emp.name,
        type: getRandomItem(['paid', 'sick', 'unpaid']),
        startDate: new Date(Date.now() + Math.random() * 10000000000).toISOString().split('T')[0],
        endDate: new Date(Date.now() + 15000000000 + Math.random() * 10000000000).toISOString().split('T')[0],
        reason: 'Personal reasons and family visit',
        status: getRandomItem(['pending', 'approved', 'rejected']),
        appliedOn: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
      });
    }
  });
  return leaves.sort((a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime());
}

export function generateMockAttendance(employees: Employee[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  [today, yesterday].forEach(date => {
    employees.forEach(emp => {
      if (emp.status === 'inactive') return;
      if (Math.random() > 0.1) {
        const checkIn = `${date}T09:${Math.floor(Math.random() * 30).toString().padStart(2, '0')}:00Z`;
        const checkOut = date === today && Math.random() > 0.5 ? null : `${date}T17:${Math.floor(30 + Math.random() * 30).toString().padStart(2, '0')}:00Z`;
        
        // Calculate mock working hours if checked out
        let workingHours = null;
        if (checkIn && checkOut) {
           const inTime = new Date(checkIn).getTime();
           const outTime = new Date(checkOut).getTime();
           const diff = outTime - inTime;
           const h = Math.floor(diff / 3600000);
           const m = Math.floor((diff % 3600000) / 60000);
           workingHours = `${h}h ${m}m`;
        }
        
        records.push({
          id: `ATT-${Math.floor(Math.random() * 1000000)}`,
          employeeId: emp.id,
          date,
          checkIn,
          checkOut,
          workingHours,
          status: 'present'
        });
      } else {
        records.push({
          id: `ATT-${Math.floor(Math.random() * 1000000)}`,
          employeeId: emp.id,
          date,
          checkIn: null,
          checkOut: null,
          workingHours: null,
          status: getRandomItem(['absent', 'leave'])
        });
      }
    });
  });
  
  return records;
}

export function generateMockPayslips(employees: Employee[]): Payslip[] {
  const payslips: Payslip[] = [];
  employees.forEach((emp, i) => {
    if (emp.status === 'inactive') return;
    
    const currentDate = new Date();
    for (let m = 0; m < 3; m++) {
      const basic = emp.salary / 12;
      const allowances = basic * 0.2; // 20% of basic
      const tax = basic * 0.1; // 10% tax
      const pf = basic * 0.05; // 5% PF
      const deductions = tax + pf;
      
      const monthName = new Date(currentDate.getFullYear(), currentDate.getMonth() - m, 1).toLocaleString('default', { month: 'long' });
      
      payslips.push({
        id: `PS-${1000 + i}-${m}`,
        employeeId: emp.id,
        month: monthName,
        year: currentDate.getFullYear(),
        basicSalary: basic,
        allowances,
        bonuses: Math.random() > 0.8 ? 1000 : 0,
        deductions,
        tax,
        pf,
        netSalary: basic + allowances - deductions + (Math.random() > 0.8 ? 1000 : 0),
        status: m === 0 ? 'pending' : 'paid',
      });
    }
  });
  return payslips;
}

export function generateMockNotifications(): AppNotification[] {
  return [
    {
      id: `NOTIF-1`,
      userId: 'all',
      title: 'Company Townhall Meeting',
      message: 'Join us for the Q3 townhall meeting this Friday at 10 AM.',
      type: 'announcement',
      read: false,
      date: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: `NOTIF-2`,
      userId: 'EMP-1001',
      title: 'Leave Approved',
      message: 'Your Paid Leave request has been approved by HR.',
      type: 'leave',
      read: true,
      date: new Date(Date.now() - 86400000).toISOString()
    }
  ];
}
