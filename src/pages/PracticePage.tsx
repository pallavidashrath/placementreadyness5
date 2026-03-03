import React from 'react';
import { BookOpen } from 'lucide-react';

export const PracticePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BookOpen className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Practice Problems</h2>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600 mb-4">
          Practice coding problems to improve your skills. Select a category to begin.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Dynamic Programming', 'Graphs'].map((topic) => (
            <div
              key={topic}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition-colors cursor-pointer"
            >
              <h4 className="font-medium text-gray-900">{topic}</h4>
              <p className="text-sm text-gray-500 mt-1">0 problems solved</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
