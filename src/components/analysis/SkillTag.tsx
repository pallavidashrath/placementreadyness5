import React from 'react';
import type { SkillConfidence } from '../../types/analysis';

interface SkillTagProps {
  skill: string;
  categoryColor: string;
  confidence: SkillConfidence;
  onToggle: (skill: string, confidence: SkillConfidence) => void;
}

export const SkillTag: React.FC<SkillTagProps> = ({
  skill,
  categoryColor,
  confidence,
  onToggle,
}) => {
  const isKnow = confidence === 'know';

  return (
    <div className="relative group">
      <button
        onClick={() => onToggle(skill, isKnow ? 'practice' : 'know')}
        className={`
          px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200
          ${categoryColor}
          ${isKnow ? 'ring-2 ring-green-500 ring-offset-1' : 'opacity-80 hover:opacity-100'}
        `}
        title={isKnow ? 'Click to mark as needs practice' : 'Click to mark as known'}
      >
        <span className="flex items-center gap-1.5">
          {isKnow && (
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
          {skill}
        </span>
      </button>
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
        {isKnow ? 'I know this' : 'Need practice'}
      </div>
    </div>
  );
};
