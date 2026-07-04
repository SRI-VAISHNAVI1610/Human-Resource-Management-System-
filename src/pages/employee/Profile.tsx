import { useState } from "react";
import { useStore } from "../../store";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Modal } from "../../components/ui/Modal";
import { MapPin, Phone, Mail, Building, Calendar, FileText, Edit2, Droplet, Star, UserCircle, UploadCloud } from "lucide-react";
import type { Employee } from "../../types";
import { Badge } from "../../components/ui/Badge";

export function EmployeeProfile() {
  const currentUser = useStore(state => state.currentUser);
  const employees = useStore(state => state.employees);
  const updateProfile = useStore(state => state.updateProfile);
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const employeeData = employees.find(e => e.id === currentUser?.id) as Employee;
  
  const [editForm, setEditForm] = useState({
    phone: employeeData?.phone || '',
    address: employeeData?.address || '',
    emergencyContact: employeeData?.emergencyContact || '',
    bloodGroup: employeeData?.bloodGroup || '',
  });
  
  const [skillsText, setSkillsText] = useState(employeeData?.skills?.join(', ') || '');

  if (!employeeData) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...editForm,
      skills: skillsText.split(',').map(s => s.trim()).filter(s => s.length > 0)
    });
    setIsEditModalOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">My Profile</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">View and manage your personal information</p>
        </div>
        <Button className="gap-2" onClick={() => setIsEditModalOpen(true)}>
          <Edit2 size={16} /> Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-t-4 border-t-brand-500">
          <CardContent className="p-6 text-center">
            <div className="relative inline-block mx-auto mb-4 group">
              <Avatar src={employeeData.avatar} alt={employeeData.name} size="xl" className="h-28 w-28 border-4 border-white shadow-sm dark:border-slate-800" />
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <UploadCloud className="text-white" size={24} />
              </div>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">{employeeData.name}</h2>
            <p className="text-brand-600 dark:text-brand-400 font-medium">{employeeData.designation}</p>
            
            <div className="mt-4 flex justify-center gap-2">
              <Badge variant="outline" className="capitalize">{employeeData.employmentType || 'Full-time'}</Badge>
              <Badge variant="success" className="capitalize">{(employeeData.employmentStatus || 'active').replace('_', ' ')}</Badge>
            </div>

            <div className="mt-8 flex flex-col gap-4 text-left">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <Building size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Department</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{employeeData.department}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <UserCircle size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Manager</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{employees.find(e => e.id === employeeData.manager)?.name || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <Calendar size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Date of Joining</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{new Date(employeeData.joiningDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email Address</p>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-medium">
                    <Mail size={16} className="text-slate-400" /> {employeeData.email}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone Number</p>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-medium">
                    <Phone size={16} className="text-slate-400" /> {employeeData.phone}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Emergency Contact</p>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-medium">
                    <Phone size={16} className="text-red-400" /> {employeeData.emergencyContact}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Blood Group</p>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-medium">
                    <Droplet size={16} className="text-red-500" /> {employeeData.bloodGroup}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Address</p>
                  <div className="flex items-start gap-2 text-slate-900 dark:text-slate-100 font-medium">
                    <MapPin size={16} className="text-slate-400 mt-0.5 flex-shrink-0" /> 
                    <span className="leading-snug">{employeeData.address}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <CardTitle className="flex items-center gap-2"><Star size={18} className="text-amber-500"/> Skills & Expertise</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2">
                {employeeData.skills?.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 hover:border-brand-300 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
                {!employeeData.skills?.length && (
                  <p className="text-sm text-slate-500">No skills added yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <CardTitle>My Documents</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {employeeData.documents?.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 flex items-center justify-center">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{doc.name}</p>
                        <p className="text-xs text-slate-500">Added {new Date(doc.uploadDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {!employeeData.documents?.length && (
                  <p className="text-sm text-slate-500 col-span-2">No documents uploaded.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Profile">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input 
                value={editForm.phone}
                onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Emergency Contact</label>
              <Input 
                value={editForm.emergencyContact}
                onChange={(e) => setEditForm({...editForm, emergencyContact: e.target.value})}
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Blood Group</label>
            <select 
              className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50"
              value={editForm.bloodGroup}
              onChange={(e) => setEditForm({...editForm, bloodGroup: e.target.value})}
              required
            >
              <option value="">Select Group</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Skills (comma separated)</label>
            <Input 
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="React, TypeScript, Design..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Address</label>
            <textarea 
              className="w-full min-h-[80px] p-3 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50"
              value={editForm.address}
              onChange={(e) => setEditForm({...editForm, address: e.target.value})}
              required
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
