import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-100/60 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Exam revision, made structured
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Plan your exams.
            <br />
            <span className="text-brand-600">One sprint at a time.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
            StudySprint turns your subjects, exam dates, confidence levels, and
            weak topics into a clear, prioritized revision plan — so you always
            know what to study first.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/planner?demo=1">
              <Button size="lg" className="w-full sm:w-auto">
                Try the demo plan
              </Button>
            </Link>
            <Link href="/planner">
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Start planning
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            No sign-up. No clutter. Just a plan you can act on today.
          </p>
        </div>
      </div>
    </section>
  );
}
