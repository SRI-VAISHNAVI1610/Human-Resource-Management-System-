import { useStore } from "../../store";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Clock, Calendar, CheckSquare, Megaphone, Gift, ChevronRight, Activity } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Link } from "react-router-dom";
import { useState } from "react";

export function EmployeeDashboard() {
  const currentUser = useStore(state => state.currentUser);
  const employees = useStore(state => state.employees);
  const checkIn = useStore(state => state.checkIn);
  const checkOut = useStore(state => state.checkOut);
  const attendance = useStore(state => state.attendance);
  const leaves = useStore(state => state.leaveRequests);
  const notifications = useStore(state => state.notifications);

  if (!currentUser) return null;

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const empData = employees.find(e => e.id === currentUser.id);
  const selectedRecord = attendance.find(a => a.employeeId === currentUser.id && a.date === selectedDate);
  const myLeaves = leaves.filter(l => l.employeeId === currentUser.id);
  const pendingLeaves = myLeaves.filter(l => l.status === 'pending');
  const announcements = notifications.filter(n => n.type === 'announcement' || n.userId === 'all');
  
  // Calculate attendance % for the month
  const currentMonthStr = new Date().toISOString().substring(0, 7); // YYYY-MM
  const monthRecords = attendance.filter(a => a.employeeId === currentUser.id && a.date.startsWith(currentMonthStr));
  const totalDays = monthRecords.length || 1; // avoid /0
  const presentDays = monthRecords.filter(a => a.status === 'present').length;
  const attendancePercent = Math.round((presentDays / totalDays) * 100);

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

  const checkedInTime = formatTime(selectedRecord?.checkIn) || 'Not Checked In';
  const checkedOutTime = formatTime(selectedRecord?.checkOut) || (selectedRecord?.checkIn ? 'Active' : '--:--');
  const hoursWorked = selectedRecord?.workingHours || '0h 0m';

  const handleCheckIn = () => {
    const res = checkIn(selectedDate);
    if (!res.success) alert(res.error);
  };

  const handleCheckOut = () => {
    const res = checkOut(selectedDate);
    if (!res.success) alert(res.error);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-brand-600 dark:bg-brand-900 rounded-2xl p-6 text-white shadow-soft">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
          <p className="text-brand-100 mt-1">Here is your dashboard for today.</p>
        </div>
        <div className="text-right text-brand-100 text-sm font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-4 border-b border-slate-100 dark:border-slate-800">
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Clock className="text-brand-500" size={20} /> Attendance</span>
                <div className="flex items-center gap-3">
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                    className="px-2 py-1 text-sm rounded bg-slate-100 dark:bg-slate-800 border-transparent focus:ring-2 focus:ring-brand-500 outline-none text-slate-700 dark:text-slate-300"
                  />
                  <span className="text-sm font-normal text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full flex items-center gap-2">
                    <Activity size={14} className={selectedRecord?.checkIn && !selectedRecord?.checkOut ? "text-green-500 animate-pulse" : "text-slate-400"} />
                    {hoursWorked}
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl mb-6">
                <div className="text-center w-1/2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Check In</p>
                  <p className={`text-lg font-bold ${selectedRecord?.checkIn ? 'text-slate-900 dark:text-slate-50' : 'text-slate-400'}`}>{checkedInTime}</p>
                </div>
                <div className="w-px h-10 bg-slate-200 dark:bg-slate-700"></div>
                <div className="text-center w-1/2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Check Out</p>
                  <p className={`text-lg font-bold ${selectedRecord?.checkOut ? 'text-slate-900 dark:text-slate-50' : (selectedRecord?.checkIn ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400')}`}>{checkedOutTime}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button 
                  className="flex-1 font-semibold" 
                  disabled={!!selectedRecord?.checkIn}
                  onClick={handleCheckIn}
                >
                  {selectedRecord?.checkIn ? 'Checked In' : 'Check In Now'}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 font-semibold"
                  disabled={!selectedRecord?.checkIn || !!selectedRecord?.checkOut}
                  onClick={handleCheckOut}
                >
                  {selectedRecord?.checkOut ? 'Checked Out' : 'Check Out'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-base">
                  <span className="flex items-center gap-2"><Calendar className="text-brand-500" size={18} /> Leave Balance</span>
                  <Link to="/employee/leave/apply" className="text-brand-600 dark:text-brand-400 hover:underline text-xs">Apply</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-2">
                <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 text-center bg-brand-50 dark:bg-brand-900/20">
                  <span className="text-xl font-bold text-brand-700 dark:text-brand-300">{empData?.leaveBalances?.paid || 0}</span>
                  <span className="block text-[10px] text-brand-600/70 dark:text-brand-400/70 uppercase tracking-wider font-semibold mt-1">Paid</span>
                </div>
                <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-xl font-bold text-slate-700 dark:text-slate-300">{empData?.leaveBalances?.sick || 0}</span>
                  <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-1">Sick</span>
                </div>
                <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-xl font-bold text-slate-700 dark:text-slate-300">{empData?.leaveBalances?.unpaid || 0}</span>
                  <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-1">Unpaid</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-base">
                  <span className="flex items-center gap-2"><CheckSquare className="text-brand-500" size={18} /> Pending Approvals</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {pendingLeaves.length > 0 ? (
                  <div className="space-y-3">
                    {pendingLeaves.slice(0, 2).map(l => (
                      <div key={l.id} className="flex justify-between items-center p-2 rounded bg-slate-50 dark:bg-slate-800/50">
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-50 capitalize">{l.type} Leave</p>
                          <p className="text-xs text-slate-500">{new Date(l.startDate).toLocaleDateString()}</p>
                        </div>
                        <span className="text-xs font-medium text-amber-600 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded">Pending</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-500">
                    <p className="text-sm">No pending requests.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Megaphone className="text-blue-500" size={18}/> Company Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {announcements.slice(0, 3).map(a => (
                  <div key={a.id} className="border-l-2 border-brand-500 pl-3 py-1">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-slate-50 leading-tight mb-1">{a.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{a.message}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{new Date(a.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Gift className="text-green-500" size={18}/> Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span>Payroll Disbursal</span>
                  </div>
                  <span className="text-slate-500 font-medium">30th</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    <span>Public Holiday</span>
                  </div>
                  <span className="text-slate-500 font-medium">15th</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0">
            <CardContent className="p-6">
              <p className="text-slate-300 text-sm font-medium mb-1">Monthly Attendance</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold">{attendancePercent}%</h3>
                <Link to="/employee/attendance" className="text-brand-300 hover:text-white text-xs flex items-center transition-colors">
                  View details <ChevronRight size={14} />
                </Link>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="bg-brand-400 h-full rounded-full transition-all duration-1000" style={{ width: `${attendancePercent}%` }}></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
