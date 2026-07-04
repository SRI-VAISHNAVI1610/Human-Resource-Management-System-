import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Download } from "lucide-react";

export function EmployeePayroll() {
  const currentUser = useStore(state => state.currentUser);
  const payslips = useStore(state => state.payslips);

  if (!currentUser) return null;

  const myPayslips = payslips.filter(p => p.employeeId === currentUser.id).sort((a, b) => b.year - a.year);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">My Payroll</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">View and download your payslips</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Month / Year</TableHead>
              <TableHead>Basic Salary</TableHead>
              <TableHead>Allowances</TableHead>
              <TableHead>Deductions</TableHead>
              <TableHead>Tax & PF</TableHead>
              <TableHead>Net Salary</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myPayslips.map((payslip) => (
              <TableRow key={payslip.id}>
                <TableCell className="font-medium text-slate-900 dark:text-slate-100">{payslip.month} {payslip.year}</TableCell>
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
            ))}
            {myPayslips.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-slate-500">
                  No payslips found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
