import React from 'react';
import { ClipboardCheck } from 'lucide-react';

export const AssessmentsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <ClipboardCheck className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Assessments</h2>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600 mb-6">
          Take timed assessments to evaluate your preparation level.
        </p>
        <div className="space-y-4">
          {[
            { name: 'Aptitude Test', duration: '30 min', questions: 30 },
            { name: 'Technical Round 1', duration: '45 min', questions: 20 },
            { name: 'Coding Challenge', duration: '60 min', questions: 3 },
          ].map((assessment) => (
            <div
              key={assessment.name}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors"
            >
              <div>
                <h4 className="font-medium text-gray-900">{assessment.name}</h4>
                <p className="text-sm text-gray-500">
                  {assessment.questions} questions • {assessment.duration}
                </p>
              </div>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors">
                Start
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
