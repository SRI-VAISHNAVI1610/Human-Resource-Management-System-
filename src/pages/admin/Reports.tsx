import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Download, BarChart2 } from "lucide-react";

export function AdminReports() {
  const reports = [
    { title: "Monthly Attendance Summary", desc: "Aggregated attendance data across all departments.", type: "PDF" },
    { title: "Leave Patterns Analysis", desc: "Insights into employee leave utilization.", type: "Excel" },
    { title: "Payroll Expense Report", desc: "Detailed breakdown of monthly salary expenses.", type: "Excel" },
    { title: "Department Headcount", desc: "Current employee count by department.", type: "PDF" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Reports</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Generate and download company analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, idx) => (
          <Card key={idx} className="hover:border-brand-300 dark:hover:border-brand-700 transition-colors">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart2 size={18} className="text-brand-600 dark:text-brand-400" />
                {report.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">
                {report.desc}
              </p>
              <Button variant="outline" className="w-full gap-2 text-brand-600 border-brand-200 hover:bg-brand-50 dark:border-brand-900 dark:text-brand-400 dark:hover:bg-brand-900/30">
                <Download size={16} /> Export as {report.type}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
