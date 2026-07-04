import { useState } from "react";
import { useStore } from "../../store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { Search, Plus, Edit, Trash2 } from "lucide-react";

export function AdminEmployees() {
  const employees = useStore(state => state.employees);
  const deleteEmployee = useStore(state => state.deleteEmployee);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Employees</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your company workforce</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} /> Add Employee
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-soft">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="w-full max-w-sm">
            <Input 
              icon={<Search size={18} />} 
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Showing {filteredEmployees.length} employees
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>ID</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar src={emp.avatar} alt={emp.name} />
                    <div>
                      <div className="font-medium text-slate-900 dark:text-slate-100">{emp.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{emp.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">{emp.employeeId}</TableCell>
                <TableCell>
                  <div>
                    <div className="text-sm text-slate-900 dark:text-slate-100">{emp.designation}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{emp.department}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={emp.status === 'active' ? 'success' : emp.status === 'on_leave' ? 'warning' : 'danger'}>
                    {emp.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                      <Edit size={16} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this employee?")) {
                          deleteEmployee(emp.id);
                        }
                      }}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredEmployees.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No employees found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
