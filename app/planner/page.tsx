import { Suspense } from "react";
import { PlannerClient } from "@/components/planner/PlannerClient";

export default function PlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-sm text-slate-500">Loading planner…</div>
        </div>
      }
    >
      <PlannerClient />
    </Suspense>
  );
}
