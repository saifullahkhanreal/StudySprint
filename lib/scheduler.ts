import {
  PlanResult,
  PlannerConfig,
  PriorityEntry,
  ScheduledSession,
  Subject,
  SubjectWithPlan,
} from "./types";
import {
  addDays,
  dayLabel,
  daysBetween,
  todayISO,
} from "./utils";

// Tuning weights for the deterministic priority score.
// Urgency (exam closeness) is the strongest signal, then confidence, then weak topics.
const WEIGHT_URGENCY = 1.0;
const WEIGHT_CONFIDENCE = 0.55;
const WEIGHT_WEAK_TOPICS = 0.4;

// Limits to keep the plan believable and avoid overload.
const MAX_HOURS_PER_SESSION = 2.5;
const MIN_HOURS_PER_SESSION = 0.5;
const MAX_HOURS_PER_SUBJECT_PER_DAY = 2.5;
const SCHEDULE_DAYS = 7;
const HOUR_STEP = 0.5; // sessions snap to half hours

/**
 * Compute a deterministic priority score for a subject.
 *
 * Formula:
 *   urgencyScore   = 100 / (daysUntilExam + 1)   (closer exam => much higher)
 *   confidenceScore = (6 - confidence) * 8        (lower confidence => higher)
 *   weakTopicsScore = weakTopics.length * 6        (more gaps => higher)
 *   total = urgency*W + confidence*W + weak*W
 */
export function computePriorityScore(
  subject: Subject,
  today: string
): { score: number; daysUntilExam: number } {
  const rawDays = daysBetween(today, subject.examDate);
  const daysUntilExam = Math.max(0, rawDays);

  const urgencyScore = 100 / (daysUntilExam + 1);
  const confidenceScore = (6 - subject.confidence) * 8;
  const weakTopicsScore = subject.weakTopics.length * 6;

  const score =
    urgencyScore * WEIGHT_URGENCY +
    confidenceScore * WEIGHT_CONFIDENCE +
    weakTopicsScore * WEIGHT_WEAK_TOPICS;

  return { score: Math.round(score * 100) / 100, daysUntilExam };
}

/**
 * Build the full study plan from subjects + config.
 * Pure function: same inputs => same output.
 */
export function buildPlan(
  subjects: Subject[],
  config: PlannerConfig
): PlanResult {
  const today = todayISO();
  const startDate = config.startDate || today;

  // 1. Score every subject and attach a plan-level summary.
  const withScores: SubjectWithPlan[] = subjects
    .map((subject) => {
      const { score, daysUntilExam } = computePriorityScore(subject, today);
      return { ...subject, priorityScore: score, priorityRank: 0, weeklyHours: 0, daysUntilExam };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .map((subject, index) => ({
      ...subject,
      priorityRank: index + 1,
    }));

  // 2. Compute weekly hour distribution by priority weight.
  const totalWeeklyHours = config.dailyHours * SCHEDULE_DAYS;
  const totalWeight = withScores.reduce(
    (sum, s) => sum + Math.max(1, s.priorityScore),
    0
  );

  withScores.forEach((subject) => {
    const weight = Math.max(1, subject.priorityScore);
    const raw = (weight / totalWeight) * totalWeeklyHours;
    subject.weeklyHours = snapToStep(raw, HOUR_STEP);
  });

  // 3. Build the weekly schedule day by day.
  const weeklySchedule = buildWeeklySchedule(withScores, config, startDate);

  // 4. Today's tasks come from the first day of the schedule.
  const todayTasks = weeklySchedule[0]?.sessions ?? [];

  // 5. Priority ranking table.
  const priorityRanking: PriorityEntry[] = withScores.map((s) => ({
    subjectId: s.id,
    subjectName: s.name,
    score: s.priorityScore,
    examDate: s.examDate,
    daysUntilExam: s.daysUntilExam,
    confidence: s.confidence,
    weakTopicCount: s.weakTopics.length,
    weeklyHours: s.weeklyHours,
  }));

  // 6. Summary stats.
  const upcoming = [...withScores].sort(
    (a, b) => a.daysUntilExam - b.daysUntilExam
  );
  const nextExam = upcoming[0];
  const atRiskCount = withScores.filter(
    (s) => s.daysUntilExam <= 7 || s.confidence <= 2
  ).length;

  const summary = {
    totalSubjects: withScores.length,
    weeklyHours: totalWeeklyHours,
    nextExamDays: nextExam?.daysUntilExam ?? 0,
    nextExamName: nextExam?.name ?? "—",
    atRiskCount,
  };

  return {
    generatedAt: new Date().toISOString(),
    subjects: withScores,
    todayTasks,
    weeklySchedule,
    priorityRanking,
    summary,
  };
}

/**
 * Build a 7-day schedule starting at `startDate`.
 * Each day distributes `dailyHours` across subjects by priority weight,
 * capped per-subject per-day and per-session to avoid overload.
 */
function buildWeeklySchedule(
  subjects: SubjectWithPlan[],
  config: PlannerConfig,
  startDate: string
): Array<{
  date: string;
  label: string;
  dayKey: string;
  totalHours: number;
  sessions: ScheduledSession[];
}> {
  const schedule: Array<{
    date: string;
    label: string;
    dayKey: string;
    totalHours: number;
    sessions: ScheduledSession[];
  }> = [];

  // Per-subject remaining weekly hours budget.
  const remainingBudget = new Map<string, number>();
  subjects.forEach((s) => remainingBudget.set(s.id, s.weeklyHours));

  // Weak-topic rotation pointer per subject, so each session focuses on different gaps.
  const topicPointer = new Map<string, number>();
  subjects.forEach((s) => topicPointer.set(s.id, 0));

  for (let offset = 0; offset < SCHEDULE_DAYS; offset++) {
    const date = addDays(startDate, offset);
    const label = dayLabel(date);

    // Only subjects whose exam hasn't passed yet should be studied on this day.
    const activeSubjects = subjects.filter(
      (s) => daysBetween(date, s.examDate) >= 0
    );

    const sessions = distributeDay(
      activeSubjects,
      config.dailyHours,
      date,
      remainingBudget,
      topicPointer
    );

    const totalHours = sessions.reduce((sum, s) => sum + s.hours, 0);

    schedule.push({
      date,
      label,
      dayKey: `${label} ${parseDay(date)}`,
      totalHours,
      sessions,
    });
  }

  return schedule;
}

/**
 * Distribute one day's hours across the given (priority-sorted) subjects.
 * Uses a weighted split, snaps to half hours, caps per subject per day,
 * and respects each subject's remaining weekly budget.
 */
function distributeDay(
  subjects: SubjectWithPlan[],
  dailyHours: number,
  date: string,
  remainingBudget: Map<string, number>,
  topicPointer: Map<string, number>
): ScheduledSession[] {
  if (subjects.length === 0 || dailyHours <= 0) return [];

  const sessions: ScheduledSession[] = [];
  let hoursLeft = dailyHours;

  // Weighted allocation: higher priority gets more time, but capped.
  const totalWeight = subjects.reduce(
    (sum, s) => sum + Math.max(1, s.priorityScore),
    0
  );

  // First pass: compute a raw target per subject, capped by session and daily limits.
  const targets = subjects.map((s) => {
    const weight = Math.max(1, s.priorityScore);
    const rawTarget = (weight / totalWeight) * dailyHours;
    const budget = remainingBudget.get(s.id) ?? 0;
    const capped = Math.min(
      rawTarget,
      MAX_HOURS_PER_SUBJECT_PER_DAY,
      budget
    );
    return { subject: s, target: snapToStep(Math.max(0, capped), HOUR_STEP) };
  });

  // Allocate targets, respecting the day's total hours.
  for (const { subject, target } of targets) {
    if (hoursLeft < MIN_HOURS_PER_SESSION) break;
    const allocated = Math.min(target, hoursLeft);
    if (allocated < MIN_HOURS_PER_SESSION) continue;

    const hours = snapToStep(allocated, HOUR_STEP);
    const focus = pickFocusTopics(subject, topicPointer);

    sessions.push({
      subjectId: subject.id,
      subjectName: subject.name,
      date,
      hours,
      focusTopics: focus,
      priorityRank: subject.priorityRank,
    });

    hoursLeft = snapToStep(hoursLeft - hours, HOUR_STEP);
    remainingBudget.set(
      subject.id,
      snapToStep((remainingBudget.get(subject.id) ?? 0) - hours, HOUR_STEP)
    );
  }

  // Second pass: if there is still time left in the day and budget remaining
  // on lower-priority subjects, fill it up (rounded to half hours).
  if (hoursLeft >= MIN_HOURS_PER_SESSION) {
    for (const subject of subjects) {
      if (hoursLeft < MIN_HOURS_PER_SESSION) break;
      const alreadyToday = sessions
        .filter((s) => s.subjectId === subject.id)
        .reduce((sum, s) => sum + s.hours, 0);
      const budget = remainingBudget.get(subject.id) ?? 0;
      const room = Math.min(
        MAX_HOURS_PER_SUBJECT_PER_DAY - alreadyToday,
        budget,
        hoursLeft
      );
      if (room < MIN_HOURS_PER_SESSION) continue;

      const hours = snapToStep(room, HOUR_STEP);
      const focus = pickFocusTopics(subject, topicPointer);
      sessions.push({
        subjectId: subject.id,
        subjectName: subject.name,
        date,
        hours,
        focusTopics: focus,
        priorityRank: subject.priorityRank,
      });
      hoursLeft = snapToStep(hoursLeft - hours, HOUR_STEP);
      remainingBudget.set(
        subject.id,
        snapToStep(budget - hours, HOUR_STEP)
      );
    }
  }

  // Keep priority order stable.
  sessions.sort((a, b) => a.priorityRank - b.priorityRank);
  return sessions;
}

/**
 * Pick up to 2 weak topics for a session, rotating through the subject's list
 * so different gaps get attention across the week.
 */
function pickFocusTopics(
  subject: SubjectWithPlan,
  topicPointer: Map<string, number>
): string[] {
  if (subject.weakTopics.length === 0) return [];
  const start = topicPointer.get(subject.id) ?? 0;
  const picks: string[] = [];
  for (let i = 0; i < Math.min(2, subject.weakTopics.length); i++) {
    picks.push(subject.weakTopics[(start + i) % subject.weakTopics.length]);
  }
  topicPointer.set(subject.id, (start + picks.length) % subject.weakTopics.length);
  return picks;
}

function snapToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function parseDay(iso: string): number {
  const [, , d] = iso.split("-").map(Number);
  return d;
}
