import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardCheck, FileText, User, Sparkles, History } from 'lucide-react';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-primary text-white'
          : 'text-gray-600 hover:bg-primary-50 hover:text-primary'
      }`
    }
  >
    {icon}
    <span className="font-medium">{label}</span>
  </NavLink>
);

export const Sidebar: React.FC = () => {
  const navItems = [
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/dashboard/analyze', icon: <Sparkles size={20} />, label: 'Analyze JD' },
    { to: '/dashboard/history', icon: <History size={20} />, label: 'History' },
    { to: '/dashboard/practice', icon: <BookOpen size={20} />, label: 'Practice' },
    { to: '/dashboard/assessments', icon: <ClipboardCheck size={20} />, label: 'Assessments' },
    { to: '/dashboard/resources', icon: <FileText size={20} />, label: 'Resources' },
    { to: '/dashboard/profile', icon: <User size={20} />, label: 'Profile' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-primary">Placement Prep</h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </nav>
    </aside>
  );
};
