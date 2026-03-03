import React from 'react';
import { FileText } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <FileText className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Resources</h2>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600 mb-6">
          Study materials and resources to help you prepare.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Resume Tips', type: 'Guide' },
            { title: 'Interview Preparation', type: 'Video' },
            { title: 'Company Insights', type: 'Article' },
            { title: 'Salary Negotiation', type: 'Guide' },
          ].map((resource) => (
            <div
              key={resource.title}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition-colors cursor-pointer"
            >
              <span className="text-xs font-medium text-primary bg-primary-100 px-2 py-1 rounded">
                {resource.type}
              </span>
              <h4 className="font-medium text-gray-900 mt-2">{resource.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
