export type SkillCategory = 
  | 'coreCS'
  | 'languages'
  | 'web'
  | 'data'
  | 'cloudDevOps'
  | 'testing';

export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
}

export interface RoundChecklist {
  round: number;
  title: string;
  items: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  checklist: RoundChecklist[];
  plan: DayPlan[];
  questions: string[];
  readinessScore: number;
}

export interface HistoryEntry extends AnalysisResult {}
