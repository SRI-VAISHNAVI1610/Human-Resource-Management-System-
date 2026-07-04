import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { Check, X } from "lucide-react";

export function AdminLeave() {
  const leaves = useStore(state => state.leaveRequests);
  const updateLeaveStatus = useStore(state => state.updateLeaveStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Leave Applications</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Review and manage employee leave requests</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Leave Type</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Applied On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaves.map((leave) => (
              <TableRow key={leave.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar fallback={leave.employeeName.charAt(0)} />
                    <div className="font-medium text-slate-900 dark:text-slate-100">{leave.employeeName}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="capitalize font-medium">{leave.type} Leave</div>
                  <div className="text-xs text-slate-500 truncate max-w-[200px]">{leave.reason}</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-slate-500">
                    {Math.ceil((new Date(leave.endDate).getTime() - new Date(leave.startDate).getTime()) / (1000 * 3600 * 24)) + 1} Days
                  </div>
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {new Date(leave.appliedOn).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge variant={leave.status === 'approved' ? 'success' : leave.status === 'rejected' ? 'danger' : 'warning'}>
                    {leave.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {leave.status === 'pending' ? (
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-green-600 border-green-200 hover:bg-green-50 dark:border-green-900/50 dark:hover:bg-green-900/20"
                        onClick={() => updateLeaveStatus(leave.id, 'approved')}
                      >
                        <Check size={16} className="mr-1" /> Approve
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-900/20"
                        onClick={() => updateLeaveStatus(leave.id, 'rejected')}
                      >
                        <X size={16} className="mr-1" /> Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic">Processed</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {leaves.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-slate-500">
                  No leave requests found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
