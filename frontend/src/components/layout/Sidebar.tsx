import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Map, 
  BookOpen, 
  User, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  GraduationCap,
  Briefcase,
  Video,
  Brain,
  Search,
  Bot,
  Calendar
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Briefcase, label: 'My Portfolio', path: '/portfolio' },
  { icon: FileText, label: 'Resume Analysis', path: '/resume-analysis' },
  { icon: MessageSquare, label: 'AI Interview Q&A', path: '/interview-questions' },
  { icon: Video, label: 'Mock Interview', path: '/mock-interview' },
  { icon: Bot, label: 'AI Career Chat', path: '/ai-chat' },
  { icon: Brain, label: 'Aptitude Test', path: '/aptitude' },
  { icon: Search, label: 'Job Finder', path: '/job-finder' },
  { icon: GraduationCap, label: 'CGPA Tools', path: '/cgpa-checker' },
  { icon: Calendar, label: 'Attendance', path: '/attendance' },
  { icon: Map, label: 'Prep Roadmap', path: '/roadmap' },
  { icon: BookOpen, label: 'Resources', path: '/resources' },
];

const bottomItems = [
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored data and redirect to landing
    localStorage.clear();
    navigate('/');
  };

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 z-40",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Logo size={collapsed ? 'sm' : 'md'} showText={!collapsed} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "sidebar-item",
              isActive && "active",
              collapsed && "justify-center px-3"
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="text-sm">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-sidebar-border space-y-1">
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "sidebar-item",
              isActive && "active",
              collapsed && "justify-center px-3"
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="text-sm">{item.label}</span>}
          </NavLink>
        ))}

        <button 
          onClick={handleLogout}
          className={cn(
            "sidebar-item w-full text-destructive hover:bg-destructive/10",
            collapsed && "justify-center px-3"
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-border bg-background shadow-sm hover:bg-secondary"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>
    </aside>
  );
}
