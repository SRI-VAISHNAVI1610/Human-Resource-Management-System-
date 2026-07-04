import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "./pages/Login";
import { AppLayout } from "./components/layout/AppLayout";

// Admin Imports
import { AdminDashboard } from "./pages/admin/Dashboard";
import { AdminEmployees } from "./pages/admin/Employees";
import { AdminLeave } from "./pages/admin/Leave";
import { AdminAttendance } from "./pages/admin/Attendance";
import { AdminPayroll } from "./pages/admin/Payroll";
import { AdminReports } from "./pages/admin/Reports";
import { AdminNotifications } from "./pages/admin/Notifications";
import { AdminSettings } from "./pages/admin/Settings";

// Employee Imports
import { EmployeeDashboard } from "./pages/employee/Dashboard";
import { ApplyLeave } from "./pages/employee/ApplyLeave";
import { EmployeeProfile } from "./pages/employee/Profile";
import { EmployeeAttendance } from "./pages/employee/Attendance";
import { LeaveHistory } from "./pages/employee/LeaveHistory";
import { EmployeePayroll } from "./pages/employee/Payroll";
import { EmployeeNotifications } from "./pages/employee/Notifications";
import { EmployeeSettings } from "./pages/employee/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AppLayout role="admin" />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="employees" element={<AdminEmployees />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="leave" element={<AdminLeave />} />
          <Route path="payroll" element={<AdminPayroll />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Employee Routes */}
        <Route path="/employee" element={<AppLayout role="employee" />}>
          <Route index element={<Navigate to="/employee/dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route path="profile" element={<EmployeeProfile />} />
          <Route path="attendance" element={<EmployeeAttendance />} />
          <Route path="leave/apply" element={<ApplyLeave />} />
          <Route path="leave/history" element={<LeaveHistory />} />
          <Route path="payroll" element={<EmployeePayroll />} />
          <Route path="notifications" element={<EmployeeNotifications />} />
          <Route path="settings" element={<EmployeeSettings />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
