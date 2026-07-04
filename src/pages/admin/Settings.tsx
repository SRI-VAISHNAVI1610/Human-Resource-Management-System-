import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Save, Building, Mail, Globe } from "lucide-react";

export function AdminSettings() {
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Settings saved successfully.");
    }, 600);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Organization Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage company profile and preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Company Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center text-3xl font-bold dark:bg-brand-900/50 dark:text-brand-400">
                H
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-slate-50">Company Logo</h3>
                <p className="text-xs text-slate-500 mb-2">JPG, GIF or PNG. Max size of 800K</p>
                <Button type="button" variant="outline" size="sm">Change Logo</Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Company Name</label>
                <Input icon={<Building size={16} />} defaultValue="HR NOVA Inc." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Support Email</label>
                <Input icon={<Mail size={16} />} defaultValue="support@hrnova.com" type="email" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium">Website</label>
                <Input icon={<Globe size={16} />} defaultValue="https://hrnova.com" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <Button type="submit" disabled={loading} className="gap-2">
                <Save size={16} /> {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
