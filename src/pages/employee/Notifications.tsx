import { useStore } from "../../store";
import { Card, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Bell, Check, Trash2, Calendar, Info, DollarSign } from "lucide-react";

export function EmployeeNotifications() {
  const currentUser = useStore(state => state.currentUser);
  const notifications = useStore(state => state.notifications);
  const markNotificationRead = useStore(state => state.markNotificationRead);
  const markAllNotificationsRead = useStore(state => state.markAllNotificationsRead);
  const deleteNotification = useStore(state => state.deleteNotification);

  if (!currentUser) return null;

  const myNotifications = notifications.filter(n => n.userId === currentUser.id || n.userId === 'all').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const unreadCount = myNotifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch(type) {
      case 'leave': return <Calendar className="text-brand-500" size={20} />;
      case 'payroll': return <DollarSign className="text-green-500" size={20} />;
      case 'announcement': return <Bell className="text-blue-500" size={20} />;
      default: return <Info className="text-slate-500" size={20} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Inbox</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">You have {unreadCount} unread messages</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" className="gap-2" onClick={() => markAllNotificationsRead(currentUser.id)}>
            <Check size={16} /> Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {myNotifications.map((notif) => (
          <Card key={notif.id} className={`transition-colors ${!notif.read ? 'bg-brand-50/50 dark:bg-brand-950/20 border-brand-200 dark:border-brand-900' : ''}`}>
            <CardContent className="p-4 flex gap-4">
              <div className={`mt-1 p-2 rounded-full ${!notif.read ? 'bg-white dark:bg-slate-900 shadow-sm' : 'bg-slate-100 dark:bg-slate-800'}`}>
                {getIcon(notif.type)}
              </div>
              <div className="flex-1 flex justify-between items-start">
                <div className="flex-1">
                  <h4 className={`text-sm font-semibold mb-1 ${notif.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-slate-50'}`}>
                    {notif.title}
                  </h4>
                  <p className={`text-sm ${notif.read ? 'text-slate-500' : 'text-slate-600 dark:text-slate-300'} mb-2`}>
                    {notif.message}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(notif.date).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {!notif.read && (
                    <Button variant="outline" size="sm" onClick={() => markNotificationRead(notif.id)}>
                      <Check size={14} className="mr-1" /> Mark Read
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50" onClick={() => deleteNotification(notif.id)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {myNotifications.length === 0 && (
          <div className="text-center py-12 text-slate-500 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            <Bell size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-50 mb-1">You're all caught up!</h3>
            <p>No new notifications.</p>
          </div>
        )}
      </div>
    </div>
  );
}
