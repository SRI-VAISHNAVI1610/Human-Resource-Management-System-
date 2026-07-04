import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  FileText, 
  DollarSign, 
  PieChart, 
  Bell, 
  Settings, 
  LogOut,
  User as UserIcon,
  History
} from "lucide-react";
import { useStore } from "../../store";

interface SidebarProps {
  role: 'admin' | 'employee';
}

export function Sidebar({ role }: SidebarProps) {
  const logout = useStore(state => state.logout);

  const adminLinks = [
    { name: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Employees", to: "/admin/employees", icon: Users },
    { name: "Attendance", to: "/admin/attendance", icon: CalendarCheck },
    { name: "Leave", to: "/admin/leave", icon: FileText },
    { name: "Payroll", to: "/admin/payroll", icon: DollarSign },
    { name: "Reports", to: "/admin/reports", icon: PieChart },
    { name: "Notifications", to: "/admin/notifications", icon: Bell },
    { name: "Settings", to: "/admin/settings", icon: Settings },
  ];

  const employeeLinks = [
    { name: "Dashboard", to: "/employee/dashboard", icon: LayoutDashboard },
    { name: "My Profile", to: "/employee/profile", icon: UserIcon },
    { name: "Attendance", to: "/employee/attendance", icon: CalendarCheck },
    { name: "Apply Leave", to: "/employee/leave/apply", icon: FileText },
    { name: "Leave History", to: "/employee/leave/history", icon: History },
    { name: "Payroll", to: "/employee/payroll", icon: DollarSign },
    { name: "Notifications", to: "/employee/notifications", icon: Bell },
    { name: "Settings", to: "/employee/settings", icon: Settings },
  ];

  const links = role === 'admin' ? adminLinks : employeeLinks;

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 flex flex-col h-screen sticky top-0 transition-colors">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-lg">
            H
          </div>
          <span className="font-bold text-xl tracking-tight">HR NOVA</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                )
              }
            >
              <Icon size={18} />
              {link.name}
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
