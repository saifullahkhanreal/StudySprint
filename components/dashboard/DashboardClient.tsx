"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { SummaryHeader } from "@/components/dashboard/SummaryHeader";
import { TodaysTasks } from "@/components/dashboard/TodaysTasks";
import { PriorityList } from "@/components/dashboard/PriorityList";
import { WeeklySchedule } from "@/components/dashboard/WeeklySchedule";
import { SubjectCards } from "@/components/dashboard/SubjectCards";
import { ExportBar } from "@/components/dashboard/ExportBar";
import { PlannerState, PlanResult } from "@/lib/types";
import { loadPlanState } from "@/lib/storage";
import { buildPlan } from "@/lib/scheduler";
import { formatDateLong } from "@/lib/utils";

export function DashboardClient() {
  const [state, setState] = useState<PlannerState | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setState(loadPlanState());
    setLoaded(true);
  }, []);

  const plan: PlanResult | null = useMemo(() => {
    if (!state || state.subjects.length === 0) return null;
    return buildPlan(state.subjects, state.config);
  }, [state]);

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm text-slate-500">Loading your plan…</div>
      </div>
    );
  }

  if (!state || state.subjects.length === 0 || !plan) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50">
        <DashboardHeader />
        <main className="mx-auto flex max-w-2xl flex-1 items-center px-6 py-20">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-card">
            <h1 className="text-xl font-bold text-slate-900">
              No plan to show yet
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Add your subjects and exam dates first, then generate a plan.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/planner">
                <Button>Go to planner</Button>
              </Link>
              <Link href="/planner?demo=1">
                <Button variant="secondary">Load demo</Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const todayLabel = formatDateLong(plan.weeklySchedule[0]?.date ?? "");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <DashboardHeader>
        <ExportBar plan={plan} />
      </DashboardHeader>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Your revision plan
            </h1>
            <p className="mt-2 text-slate-600">
              Built from {state.subjects.length} subject
              {state.subjects.length === 1 ? "" : "s"} and{" "}
              {state.config.dailyHours} daily study hour
              {state.config.dailyHours === 1 ? "" : "s"}.
            </p>
          </div>
          <Link href="/planner">
            <Button variant="secondary" size="sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Edit subjects
            </Button>
          </Link>
        </div>

        <div className="space-y-8">
          <SummaryHeader summary={plan.summary} />

          <div className="grid gap-6 lg:grid-cols-2">
            <TodaysTasks tasks={plan.todayTasks} dateLabel={todayLabel} />
            <PriorityList ranking={plan.priorityRanking} />
          </div>

          <WeeklySchedule schedule={plan.weeklySchedule} />

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Subject breakdown
              </h2>
            </div>
            <SubjectCards subjects={plan.subjects} />
          </section>
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-card">
          <p className="text-sm text-slate-600">
            Want to keep this plan? Copy or export it above, or{" "}
            <Link
              href="/planner"
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              adjust your subjects
            </Link>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-xs text-slate-400">
          StudySprint · Your plan lives only in this browser.
        </div>
      </footer>
    </div>
  );
}

function DashboardHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          {children}
          <Link href="/" className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:inline">
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
