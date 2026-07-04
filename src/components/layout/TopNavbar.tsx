import { Bell, Search, Moon, Sun, User, FileText, Settings } from "lucide-react";
import { useStore } from "../../store";
import { Avatar } from "../ui/Avatar";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export function TopNavbar() {
  const navigate = useNavigate();
  const currentUser = useStore(state => state.currentUser);
  const employees = useStore(state => state.employees);
  const notifications = useStore(state => state.notifications);
  const leaves = useStore(state => state.leaveRequests);
  
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => (n.userId === currentUser?.id || n.userId === 'all') && !n.read).length;

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
    
    // Close search on click outside
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  // Search Logic
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results: Array<{id: string, title: string, subtitle: string, type: 'employee' | 'leave' | 'notification', icon: React.ReactNode, link: string}> = [];
    
    // Search Employees (Admin only)
    if (currentUser?.role === 'admin') {
      employees.filter(e => e.name.toLowerCase().includes(query) || e.department.toLowerCase().includes(query)).slice(0, 3).forEach(e => {
        results.push({
          id: e.id,
          title: e.name,
          subtitle: `${e.department} - ${e.designation}`,
          type: 'employee',
          icon: <User size={16} />,
          link: '/admin/employees'
        });
      });
    }

    // Search Leaves
    leaves.filter(l => (currentUser?.role === 'admin' || l.employeeId === currentUser?.id) && (l.type.toLowerCase().includes(query) || l.status.toLowerCase().includes(query))).slice(0, 3).forEach(l => {
      results.push({
        id: l.id,
        title: `${l.type} Leave`,
        subtitle: `Status: ${l.status}`,
        type: 'leave',
        icon: <FileText size={16} />,
        link: currentUser?.role === 'admin' ? '/admin/leave' : '/employee/leave/history'
      });
    });

    // Search Notifications
    notifications.filter(n => (n.userId === currentUser?.id || n.userId === 'all') && (n.title.toLowerCase().includes(query) || n.message.toLowerCase().includes(query))).slice(0, 3).forEach(n => {
      results.push({
        id: n.id,
        title: n.title,
        subtitle: n.message.substring(0, 40) + '...',
        type: 'notification',
        icon: <Bell size={16} />,
        link: `/${currentUser?.role}/notifications`
      });
    });

    return results;
  };

  const searchResults = getSearchResults();

  return (
    <header className="h-16 flex-shrink-0 border-b border-slate-200 bg-white/80 glass dark:border-slate-800 dark:bg-slate-950/80 sticky top-0 z-40 px-6 flex items-center justify-between">
      <div className="flex-1 max-w-md relative" ref={searchRef}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search employees, leaves, notifications..." 
          className="w-full h-10 pl-10 pr-4 rounded-full bg-slate-100 border-transparent focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 text-sm transition-all dark:bg-slate-900 dark:focus:bg-slate-950 dark:focus:border-brand-700 dark:focus:ring-brand-900 outline-none"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsSearchOpen(true);
          }}
          onFocus={() => setIsSearchOpen(true)}
        />
        
        {/* Search Results Dropdown */}
        {isSearchOpen && searchQuery.trim() && (
          <div className="absolute top-12 left-0 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50">
            {searchResults.length > 0 ? (
              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {searchResults.map((result) => (
                  <div 
                    key={result.id}
                    className="flex items-start gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg cursor-pointer transition-colors"
                    onClick={() => {
                      navigate(result.link);
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                  >
                    <div className="mt-0.5 text-brand-500 bg-brand-50 dark:bg-brand-950/50 p-1.5 rounded-md">
                      {result.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100">{result.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                No results found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button 
          onClick={() => navigate(`/${currentUser?.role}/notifications`)}
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors relative"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white dark:border-slate-950 animate-pulse"></span>
          )}
        </button>

        <button 
          onClick={() => navigate(`/${currentUser?.role}/settings`)}
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          <Settings size={20} />
        </button>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => navigate(`/${currentUser?.role}/profile`)}
        >
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-50 leading-none">{currentUser?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 capitalize">{currentUser?.role}</p>
          </div>
          <Avatar src={currentUser?.avatar} alt={currentUser?.name} />
        </div>
      </div>
    </header>
  );
}
