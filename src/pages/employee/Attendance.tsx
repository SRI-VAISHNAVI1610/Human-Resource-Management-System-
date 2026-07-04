import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { CalendarDays, Clock, UserCheck, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function EmployeeAttendance() {
  const currentUser = useStore(state => state.currentUser);
  const attendance = useStore(state => state.attendance);
  
  if (!currentUser) return null;

  const myRecords = attendance.filter(a => a.employeeId === currentUser.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const presentDays = myRecords.filter(a => a.status === 'present').length;
  const absentDays = myRecords.filter(a => a.status === 'absent').length;
  
  // Mock weekly data for chart
  const weeklyData = Array.from({ length: 5 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (4 - i));
    return {
      name: d.toLocaleDateString('en-US', { weekday: 'short' }),
      hours: Math.random() > 0.2 ? 8 + (Math.random() * 1.5 - 0.5) : 0,
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">My Attendance</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">View your attendance history and statistics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400 flex items-center justify-center">
              <CalendarDays size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Days</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{myRecords.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400 flex items-center justify-center">
              <UserCheck size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Present</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{presentDays}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400 flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Absent</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{absentDays}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 flex items-center justify-center">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Avg Hours</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">8.2</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Working Hours (This Week)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="hours" fill="#714B67" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Recent History</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto max-h-[300px]">
            <div className="space-y-4">
              {myRecords.slice(0, 7).map(record => (
                <div key={record.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div>
                    <p className="font-medium text-sm text-slate-900 dark:text-slate-50">{new Date(record.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    {record.status === 'present' ? (
                      <p className="text-xs text-slate-500">
                        {new Date(record.checkIn!).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {record.checkOut ? new Date(record.checkOut).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Active'}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 capitalize">{record.status.replace('_', ' ')}</p>
                    )}
                  </div>
                  <Badge variant={record.status === 'present' ? 'success' : record.status === 'absent' ? 'danger' : 'warning'}>
                    {record.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Detailed Attendance Log</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myRecords.map((record) => {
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
                  <TableCell className="font-medium">{new Date(record.date).toLocaleDateString()}</TableCell>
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
            )})}
            {myRecords.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-slate-500">
                  No attendance records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
