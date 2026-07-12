"use client";

import { DaySchedule } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/Card";
import { formatHours, formatDate, rankColor } from "@/lib/utils";

interface WeeklyScheduleProps {
  schedule: DaySchedule[];
}

export function WeeklySchedule({ schedule }: WeeklyScheduleProps) {
  return (
    <Card>
      <CardHeader
        title="Weekly schedule"
        subtitle="A balanced distribution of your study time."
      />
      <div className="p-6 pt-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {schedule.map((day) => (
            <div
              key={day.date}
              className="flex flex-col rounded-xl border border-slate-100 bg-slate-50/60 p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {day.dayKey}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {formatHours(day.totalHours)}
                </span>
              </div>
              <div className="mt-2 flex-1 space-y-2">
                {day.sessions.length === 0 ? (
                  <div className="flex h-full min-h-[3rem] items-center justify-center rounded-lg border border-dashed border-slate-200 text-center text-xs text-slate-400">
                    Rest
                  </div>
                ) : (
                  day.sessions.map((session, i) => (
                    <div
                      key={`${session.subjectId}-${i}`}
                      className="rounded-lg border border-slate-200 bg-white p-2.5"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold " +
                            rankColor(session.priorityRank)
                          }
                        >
                          {session.priorityRank}
                        </span>
                        <span className="truncate text-xs font-semibold text-slate-800">
                          {session.subjectName}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-xs font-medium text-brand-700">
                          {formatHours(session.hours)}
                        </span>
                        {session.focusTopics.length > 0 && (
                          <span
                            className="truncate text-[10px] text-slate-400"
                            title={session.focusTopics.join(", ")}
                          >
                            {session.focusTopics[0]}
                            {session.focusTopics.length > 1
                              ? ` +${session.focusTopics.length - 1}`
                              : ""}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-400">
          Schedule starts {formatDate(schedule[0]?.date ?? "")}. Exams that fall
          before a given day are skipped automatically.
        </p>
      </div>
    </Card>
  );
}
