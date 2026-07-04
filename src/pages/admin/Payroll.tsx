import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Download } from "lucide-react";

export function AdminPayroll() {
  const payslips = useStore(state => state.payslips);
  const employees = useStore(state => state.employees);
  
  // Group by month and year
  const currentMonth = "June"; // Mock current month
  const currentYear = 2026;
  
  const currentPayslips = payslips.filter(p => p.month === currentMonth && p.year === currentYear);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Payroll Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">View and generate employee salaries</p>
        </div>
        <Button className="gap-2">
          Generate Payroll for {currentMonth}
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">{currentMonth} {currentYear} Payroll</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Basic Salary</TableHead>
              <TableHead>Allowances</TableHead>
              <TableHead>Deductions</TableHead>
              <TableHead>Tax & PF</TableHead>
              <TableHead>Net Salary</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentPayslips.map((payslip) => {
              const emp = employees.find(e => e.id === payslip.employeeId);
              return (
                <TableRow key={payslip.id}>
                  <TableCell className="font-medium text-slate-900 dark:text-slate-100">
                    {emp?.name || 'Unknown'}
                  </TableCell>
                  <TableCell>${payslip.basicSalary.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
                  <TableCell className="text-green-600">+${payslip.allowances.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
                  <TableCell className="text-amber-600">-${(payslip.deductions - payslip.tax - payslip.pf).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
                  <TableCell className="text-red-600">-${(payslip.tax + payslip.pf).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
                  <TableCell className="font-bold">${payslip.netSalary.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
                  <TableCell>
                    <Badge variant={payslip.status === 'paid' ? 'success' : 'warning'}>
                      {payslip.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-1 text-slate-600">
                      <Download size={14} /> PDF
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {currentPayslips.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-slate-500">
                  No payroll records generated for this month.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
