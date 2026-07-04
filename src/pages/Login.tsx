import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../components/ui/Card";
import { User, Lock, Briefcase, UserCircle } from "lucide-react";

export function Login() {
  const [role, setRole] = useState<'admin' | 'employee'>('admin');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useStore(state => state.login);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(role);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl mx-auto flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-soft">
            H
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">HR NOVA</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Enterprise Human Resource Management</p>
        </div>

        <Card className="border-0 shadow-soft-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-xl">Sign in to your account</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg mb-6">
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                  role === 'admin' 
                    ? 'bg-white text-brand-700 shadow-sm dark:bg-slate-950 dark:text-brand-400' 
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                onClick={() => setRole('admin')}
              >
                <Briefcase size={16} /> Admin / HR
              </button>
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                  role === 'employee' 
                    ? 'bg-white text-brand-700 shadow-sm dark:bg-slate-950 dark:text-brand-400' 
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                onClick={() => setRole('employee')}
              >
                <UserCircle size={16} /> Employee
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input 
                  icon={<User size={18} />} 
                  placeholder={role === 'admin' ? "admin@hrnova.com" : "employee@hrnova.com"} 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  icon={<Lock size={18} />} 
                  placeholder="••••••••" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                  <input type="checkbox" className="rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                  Remember me
                </label>
                <a href="#" className="text-brand-600 hover:text-brand-700 font-medium dark:text-brand-400 dark:hover:text-brand-300">
                  Forgot Password?
                </a>
              </div>

              <Button type="submit" className="w-full h-11 text-base">
                Sign In
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t border-slate-100 dark:border-slate-800 py-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Hackathon Demo • Pre-filled credentials will work
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
