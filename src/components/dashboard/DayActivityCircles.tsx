import React from 'react';

interface DayData {
  day: string;
  active: boolean;
}

interface DayActivityCirclesProps {
  days?: DayData[];
}

const defaultDays: DayData[] = [
  { day: 'Mon', active: true },
  { day: 'Tue', active: true },
  { day: 'Wed', active: true },
  { day: 'Thu', active: false },
  { day: 'Fri', active: true },
  { day: 'Sat', active: false },
  { day: 'Sun', active: false },
];

export const DayActivityCircles: React.FC<DayActivityCirclesProps> = ({
  days = defaultDays,
}) => {
  return (
    <div className="flex items-center justify-between mt-4">
      {days.map((dayData) => (
        <div key={dayData.day} className="flex flex-col items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
              dayData.active
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {dayData.day.charAt(0)}
          </div>
          <span className="text-xs text-gray-500">{dayData.day}</span>
        </div>
      ))}
    </div>
  );
};
