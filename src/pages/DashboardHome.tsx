import React from 'react';
import { LayoutDashboard, Target, TrendingUp, Award } from 'lucide-react';

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Target size={24} />} label="Problems Solved" value="42" />
        <StatCard icon={<TrendingUp size={24} />} label="Success Rate" value="78%" />
        <StatCard icon={<Award size={24} />} label="Rank" value="#1,234" />
        <StatCard icon={<LayoutDashboard size={24} />} label="Streak" value="5 days" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <p className="text-gray-500">Your recent practice sessions and assessments will appear here.</p>
      </div>
    </div>
  );
};
