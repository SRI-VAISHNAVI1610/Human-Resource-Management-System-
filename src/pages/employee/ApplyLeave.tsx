import { useState } from "react";
import { useStore } from "../../store";
import { Card, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { useNavigate } from "react-router-dom";

export function ApplyLeave() {
  const applyLeave = useStore(state => state.applyLeave);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    type: 'paid' as 'paid' | 'sick' | 'unpaid',
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = applyLeave({
      employeeId: '', // Taken from currentUser in store
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason
    });
    
    if (res && !res.success) {
      alert(res.error);
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setLoading(false);
      navigate("/employee/leave/history");
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Apply for Leave</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Fill out the form below to request time off.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-50">Leave Type</label>
              <Select 
                options={[
                  { value: 'paid', label: 'Paid Leave (Annual)' },
                  { value: 'sick', label: 'Sick Leave' },
                  { value: 'unpaid', label: 'Unpaid Leave' },
                ]}
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-50">Start Date</label>
                <Input 
                  type="date" 
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-50">End Date</label>
                <Input 
                  type="date" 
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-50">Reason for Leave</label>
              <textarea 
                className="w-full min-h-[100px] p-3 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50"
                placeholder="Please provide details about your leave request..."
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                required
              />
            </div>

            <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button type="submit" disabled={loading} className="w-32">
                {loading ? 'Submitting...' : 'Submit Request'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate('/employee/dashboard')}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
