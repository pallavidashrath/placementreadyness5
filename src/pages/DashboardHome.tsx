import React from 'react';
import { LayoutDashboard, Clock, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CircularProgress } from '../components/dashboard/CircularProgress';
import { SkillRadarChart } from '../components/dashboard/SkillRadarChart';
import { DayActivityCircles } from '../components/dashboard/DayActivityCircles';

const upcomingAssessments = [
  { name: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM', icon: <Clock size={16} /> },
  { name: 'System Design Review', date: 'Wed', time: '2:00 PM', icon: <Calendar size={16} /> },
  { name: 'HR Interview Prep', date: 'Friday', time: '11:00 AM', icon: <Calendar size={16} /> },
];

export const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
      </div>

      {/* 2-column grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center py-8">
            <CircularProgress value={72} max={100} />
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillRadarChart />
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">Dynamic Programming</h4>
              <p className="text-sm text-gray-500 mb-4">Continue where you left off</p>
            </div>
            <ProgressBar current={3} total={10} label="Progress" />
            <button className="w-full mt-4 bg-primary hover:bg-primary-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
              Continue
            </button>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProgressBar
              current={12}
              total={20}
              label="Problems Solved this week"
            />
            <DayActivityCircles />
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssessments.map((assessment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary">
                      {assessment.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{assessment.name}</h4>
                      <p className="text-sm text-gray-500">
                        {assessment.date} at {assessment.time}
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary-50 rounded-lg transition-colors">
                    View
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
