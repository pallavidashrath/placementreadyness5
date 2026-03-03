import React from 'react';
import { User, Mail, Calendar, Award } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <User className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
            <User size={48} className="text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">John Doe</h3>
            <p className="text-gray-500">Computer Science Student</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <Mail className="text-gray-400" size={20} />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-gray-900">john.doe@example.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="text-gray-400" size={20} />
            <div>
              <p className="text-sm text-gray-500">Joined</p>
              <p className="text-gray-900">January 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="text-gray-400" size={20} />
            <div>
              <p className="text-sm text-gray-500">Achievements</p>
              <p className="text-gray-900">5 Badges</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
