import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Building2, Briefcase, Calendar, CheckCircle2, HelpCircle, Lightbulb, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { CircularProgress } from '../components/dashboard/CircularProgress';
import { getLatestAnalysis, getHistoryItem } from '../utils/storageService';
import type { HistoryEntry, ExtractedSkills } from '../types/analysis';

const categoryLabels: Record<keyof ExtractedSkills, string> = {
  coreCS: 'Core CS',
  languages: 'Languages',
  web: 'Web Development',
  data: 'Databases',
  cloudDevOps: 'Cloud & DevOps',
  testing: 'Testing',
};

const categoryColors: Record<keyof ExtractedSkills, string> = {
  coreCS: 'bg-blue-100 text-blue-800',
  languages: 'bg-green-100 text-green-800',
  web: 'bg-purple-100 text-purple-800',
  data: 'bg-orange-100 text-orange-800',
  cloudDevOps: 'bg-cyan-100 text-cyan-800',
  testing: 'bg-pink-100 text-pink-800',
};

export const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [analysis, setAnalysis] = useState<HistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = searchParams.get('id');
    let result: HistoryEntry | null = null;

    if (id) {
      result = getHistoryItem(id);
    } else {
      result = getLatestAnalysis();
    }

    setAnalysis(result);
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="text-gray-400" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Analysis Found</h2>
        <p className="text-gray-600 mb-6">Analyze a job description to see your personalized preparation plan.</p>
        <button
          onClick={() => navigate('/analyze')}
          className="bg-primary hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Start Analysis
        </button>
      </div>
    );
  }

  const hasSkills = Object.values(analysis.extractedSkills).some((arr) => arr.length > 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/analyze')}
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Analyze
        </button>
        <div className="text-sm text-gray-500">
          Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
        </div>
      </div>

      {/* Job Info */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Building2 className="text-primary" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{analysis.company}</h2>
              <p className="flex items-center gap-2 text-gray-600 mt-1">
                <Briefcase size={16} />
                {analysis.role}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Readiness Score & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="text-primary" size={24} />
              Overall Readiness
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center py-8">
            <CircularProgress value={analysis.readinessScore} max={100} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="text-primary" size={24} />
              Key Skills Extracted
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasSkills ? (
              <div className="space-y-4">
                {(Object.keys(analysis.extractedSkills) as (keyof ExtractedSkills)[]).map(
                  (category) => {
                    const skills = analysis.extractedSkills[category];
                    if (skills.length === 0) return null;
                    return (
                      <div key={category}>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">
                          {categoryLabels[category]}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[category]}`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">General fresher stack detected</p>
                <p className="text-sm text-gray-400 mt-2">
                  No specific skills found. Preparing for standard entry-level roles.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Round-wise Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="text-primary" size={24} />
            Round-wise Preparation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {analysis.checklist.map((round) => (
              <div key={round.round} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {round.round}
                  </span>
                  <h4 className="font-semibold text-gray-900">{round.title}</h4>
                </div>
                <ul className="space-y-2">
                  {round.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-primary mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="text-primary" size={24} />
            7-Day Preparation Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {analysis.plan.map((day) => (
              <div
                key={day.day}
                className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-7 h-7 bg-primary-100 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                    {day.day}
                  </span>
                  <h4 className="font-medium text-gray-900 text-sm">{day.title}</h4>
                </div>
                <ul className="space-y-1.5">
                  {day.tasks.map((task, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                      <span className="text-primary mt-0.5">◦</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="text-primary" size={24} />
            Likely Interview Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analysis.questions.map((question, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
              >
                <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {idx + 1}
                </span>
                <p className="text-gray-700">{question}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
