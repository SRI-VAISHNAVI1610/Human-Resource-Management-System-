import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Calendar } from "lucide-react";

export function LeaveHistory() {
  const currentUser = useStore(state => state.currentUser);
  const leaves = useStore(state => state.leaveRequests);

  if (!currentUser) return null;

  const myLeaves = leaves.filter(l => l.employeeId === currentUser.id).sort((a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Leave History</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">View your past leave requests and their statuses</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Applied On</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myLeaves.map((leave) => (
              <TableRow key={leave.id}>
                <TableCell className="font-medium capitalize text-slate-900 dark:text-slate-100">
                  {leave.type} Leave
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={14} className="text-slate-400" />
                    {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {Math.ceil((new Date(leave.endDate).getTime() - new Date(leave.startDate).getTime()) / (1000 * 3600 * 24)) + 1} Days
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px] truncate" title={leave.reason}>
                  {leave.reason}
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {new Date(leave.appliedOn).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge variant={leave.status === 'approved' ? 'success' : leave.status === 'rejected' ? 'danger' : 'warning'}>
                    {leave.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {myLeaves.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  You have not applied for any leaves yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
