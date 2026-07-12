"use client";

import { ScheduledSession } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatHours, rankColor } from "@/lib/utils";

interface TodaysTasksProps {
  tasks: ScheduledSession[];
  dateLabel: string;
}

export function TodaysTasks({ tasks, dateLabel }: TodaysTasksProps) {
  const total = tasks.reduce((sum, t) => sum + t.hours, 0);

  return (
    <Card>
      <CardHeader
        title="Today's tasks"
        subtitle={dateLabel}
        action={
          <Badge tone="brand">{formatHours(total)} total</Badge>
        }
      />
      <div className="p-6 pt-4">
        {tasks.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              No sessions scheduled for today
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Enjoy the breather, or adjust your study hours.
            </p>
          </div>
        ) : (
          <ol className="space-y-3">
            {tasks.map((task, index) => (
              <li
                key={`${task.subjectId}-${index}`}
                className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-4 transition-colors hover:border-slate-200"
              >
                <span
                  className={
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold " +
                    rankColor(task.priorityRank)
                  }
                >
                  {task.priorityRank}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="truncate font-semibold text-slate-900">
                      {task.subjectName}
                    </h4>
                    <span className="shrink-0 text-sm font-semibold text-brand-700">
                      {formatHours(task.hours)}
                    </span>
                  </div>
                  {task.focusTopics.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {task.focusTopics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Card>
  );
}
