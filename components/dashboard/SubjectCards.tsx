"use client";

import { SubjectWithPlan } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  confidenceColor,
  confidenceLabel,
  formatHours,
  formatDate,
  rankColor,
  relativeDay,
} from "@/lib/utils";

interface SubjectCardsProps {
  subjects: SubjectWithPlan[];
}

export function SubjectCards({ subjects }: SubjectCardsProps) {
  if (subjects.length === 0) {
    return (
      <Card className="p-10 text-center">
        <p className="text-sm text-slate-500">No subjects in your plan.</p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {subjects.map((subject) => {
        const colors = confidenceColor(subject.confidence);
        const atRisk = subject.daysUntilExam <= 7 || subject.confidence <= 2;
        return (
          <Card key={subject.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold " +
                    rankColor(subject.priorityRank)
                  }
                >
                  {subject.priorityRank}
                </span>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    {subject.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Priority score {subject.priorityScore.toFixed(1)}
                  </p>
                </div>
              </div>
              {atRisk && <Badge tone="rose">At risk</Badge>}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Exam date
                </p>
                <p className="mt-0.5 font-medium text-slate-800">
                  {formatDate(subject.examDate)}
                </p>
                <p className="text-xs text-slate-500">
                  {relativeDay(subject.examDate)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Confidence
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${colors.dot}`} />
                  <span className={`font-medium ${colors.text}`}>
                    {confidenceLabel(subject.confidence)} · {subject.confidence}/5
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Weekly time
                </p>
                <p className="mt-0.5 font-semibold text-brand-700">
                  {formatHours(subject.weeklyHours)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Weak topics
                </p>
                <p className="mt-0.5 font-medium text-slate-800">
                  {subject.weakTopics.length}
                </p>
              </div>
            </div>

            {subject.weakTopics.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Focus areas
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {subject.weakTopics.map((topic) => (
                    <span
                      key={topic}
                      className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
