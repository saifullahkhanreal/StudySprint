import { Hero } from "@/components/landing/Hero";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { Footer } from "@/components/landing/Footer";
import { LandingNav } from "@/components/landing/LandingNav";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingNav />
      <main className="flex-1">
        <Hero />
        <FeatureCards />
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-10 text-center shadow-card sm:p-14">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Stop guessing. Start sprinting.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Enter your subjects and let StudySprint build a revision plan you
              can follow this week.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href="/planner"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-brand-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                Build my plan
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
