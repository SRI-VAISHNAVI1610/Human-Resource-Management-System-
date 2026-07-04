import { useState } from "react";
import { useStore } from "../../store";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Send, Megaphone, Bell } from "lucide-react";

export function AdminNotifications() {
  const addNotification = useStore(state => state.addNotification);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    
    setLoading(true);
    setTimeout(() => {
      addNotification({
        userId: 'all',
        title,
        message,
        type: 'announcement',
      });
      setTitle("");
      setMessage("");
      setLoading(false);
      alert("Announcement sent to all employees!");
    }, 500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Notifications Center</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Broadcast announcements to employees</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="text-brand-600 dark:text-brand-400" size={20} />
            New Announcement
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleBroadcast} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-50">Title</label>
              <Input 
                placeholder="e.g. Q3 Townhall Meeting" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-50">Message</label>
              <textarea 
                className="w-full min-h-[100px] p-3 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50"
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <div className="pt-2 flex justify-end">
              <Button type="submit" disabled={loading} className="gap-2">
                <Send size={16} /> {loading ? "Sending..." : "Send Broadcast"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="text-slate-500" size={20} />
            System Alerts (Admin view)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            No system alerts at this time.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
