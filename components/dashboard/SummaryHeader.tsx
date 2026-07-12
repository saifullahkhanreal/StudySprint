"use client";

import { PlanSummary } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { formatHours } from "@/lib/utils";

interface SummaryHeaderProps {
  summary: PlanSummary;
}

export function SummaryHeader({ summary }: SummaryHeaderProps) {
  const stats = [
    {
      label: "Subjects",
      value: String(summary.totalSubjects),
      hint: "in your plan",
    },
    {
      label: "Weekly study time",
      value: formatHours(summary.weeklyHours),
      hint: "to distribute",
    },
    {
      label: "Next exam",
      value: summary.nextExamDays === 0 ? "Today" : `${summary.nextExamDays}d`,
      hint: summary.nextExamName,
    },
    {
      label: "At risk",
      value: String(summary.atRiskCount),
      hint: "need attention",
      tone: summary.atRiskCount > 0 ? "warn" : "ok",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {stat.label}
          </p>
          <p
            className={
              "mt-2 text-3xl font-bold tracking-tight " +
              (stat.tone === "warn"
                ? "text-rose-600"
                : stat.tone === "ok"
                ? "text-emerald-600"
                : "text-slate-900")
            }
          >
            {stat.value}
          </p>
          <p className="mt-1 truncate text-sm text-slate-500">{stat.hint}</p>
        </Card>
      ))}
    </div>
  );
}
