import { Suspense } from "react";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export default function PlanPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-sm text-slate-500">Loading your plan…</div>
        </div>
      }
    >
      <DashboardClient />
    </Suspense>
  );
}
