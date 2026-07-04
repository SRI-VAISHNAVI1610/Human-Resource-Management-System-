import { useState } from "react";
import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { Search, Calendar } from "lucide-react";

export function AdminAttendance() {
  const attendance = useStore(state => state.attendance);
  const employees = useStore(state => state.employees);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);

  const filteredRecords = attendance.filter(record => {
    const emp = employees.find(e => e.id === record.employeeId);
    if (!emp) return false;
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = record.date === dateFilter;
    return matchesSearch && matchesDate;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Attendance</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Track and manage employee attendance records</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full sm:w-64">
            <Input 
              icon={<Search size={18} />} 
              placeholder="Search employee..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-auto flex items-center gap-2">
            <Calendar size={18} className="text-slate-500" />
            <Input 
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRecords.map((record) => {
              const emp = employees.find(e => e.id === record.employeeId);
              const formatTime = (isoString: string | null) => {
                if (!isoString) return null;
                try {
                  const d = new Date(isoString);
                  if (isNaN(d.getTime())) return null;
                  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                } catch {
                  return null;
                }
              };
              
              const checkedInTime = formatTime(record.checkIn) || 'Not Checked In';
              const checkedOutTime = formatTime(record.checkOut) || (record.checkIn ? 'Active' : '--:--');
              const duration = record.workingHours || '0h 0m';

              return (
                <TableRow key={record.id}>
                  <TableCell className="font-medium text-slate-900 dark:text-slate-100">
                    {emp?.name || 'Unknown'}
                  </TableCell>
                  <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                  <TableCell>{checkedInTime}</TableCell>
                  <TableCell>{checkedOutTime}</TableCell>
                  <TableCell className="font-medium text-slate-700 dark:text-slate-300">
                    {duration}
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      record.status === 'present' ? 'success' : 
                      record.status === 'absent' ? 'danger' : 
                      record.status === 'half_day' ? 'warning' : 'outline'
                    }>
                      {record.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
            {filteredRecords.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No attendance records found for this date.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
