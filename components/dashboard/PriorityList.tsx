"use client";

import { PriorityEntry } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  confidenceColor,
  confidenceLabel,
  formatHours,
  rankColor,
} from "@/lib/utils";

interface PriorityListProps {
  ranking: PriorityEntry[];
}

export function PriorityList({ ranking }: PriorityListProps) {
  return (
    <Card>
      <CardHeader
        title="Subject priority"
        subtitle="Ranked by exam urgency, confidence, and weak topics."
      />
      <div className="p-6 pt-4">
        {ranking.length === 0 ? (
          <p className="text-sm text-slate-500">No subjects to rank.</p>
        ) : (
          <ol className="space-y-2">
            {ranking.map((entry, index) => {
              const colors = confidenceColor(entry.confidence);
              return (
                <li
                  key={entry.subjectId}
                  className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50"
                >
                  <span
                    className={
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold " +
                      rankColor(index + 1)
                    }
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate font-semibold text-slate-900">
                        {entry.subjectName}
                      </h4>
                      <Badge
                        tone="neutral"
                        className={colors.bg + " " + colors.text + " " + colors.border}
                      >
                        {confidenceLabel(entry.confidence)}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Exam in {entry.daysUntilExam}d ·{" "}
                      {entry.weakTopicCount} weak topic
                      {entry.weakTopicCount === 1 ? "" : "s"} ·{" "}
                      {formatHours(entry.weeklyHours)}/week
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-slate-900">
                      {entry.score.toFixed(1)}
                    </p>
                    <p className="text-[10px] uppercase tracking-wide text-slate-400">
                      score
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </Card>
  );
}
