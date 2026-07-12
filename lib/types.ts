export type ConfidenceLevel = 1 | 2 | 3 | 4 | 5;

export interface Subject {
  id: string;
  name: string;
  examDate: string; // ISO date (YYYY-MM-DD)
  confidence: ConfidenceLevel;
  weakTopics: string[];
}

export interface PlannerConfig {
  dailyHours: number;
  startDate: string; // ISO date (YYYY-MM-DD), empty = today
}

export interface PlannerState {
  config: PlannerConfig;
  subjects: Subject[];
}

export interface SubjectWithPlan extends Subject {
  priorityScore: number;
  priorityRank: number;
  weeklyHours: number;
  daysUntilExam: number;
}

export interface ScheduledSession {
  subjectId: string;
  subjectName: string;
  date: string; // ISO date
  hours: number;
  focusTopics: string[];
  priorityRank: number;
}

export interface DaySchedule {
  date: string; // ISO date
  label: string; // e.g. "Mon"
  dayKey: string; // e.g. "Mon 14"
  totalHours: number;
  sessions: ScheduledSession[];
}

export interface PlanResult {
  generatedAt: string;
  subjects: SubjectWithPlan[];
  todayTasks: ScheduledSession[];
  weeklySchedule: DaySchedule[];
  priorityRanking: PriorityEntry[];
  summary: PlanSummary;
}

export interface PriorityEntry {
  subjectId: string;
  subjectName: string;
  score: number;
  examDate: string;
  daysUntilExam: number;
  confidence: ConfidenceLevel;
  weakTopicCount: number;
  weeklyHours: number;
}

export interface PlanSummary {
  totalSubjects: number;
  weeklyHours: number;
  nextExamDays: number;
  nextExamName: string;
  atRiskCount: number;
}
