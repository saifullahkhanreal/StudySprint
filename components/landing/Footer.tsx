import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Logo />
        <p className="text-sm text-slate-500">
          Built for students who plan ahead.
        </p>
        <nav className="flex items-center gap-5 text-sm text-slate-500">
          <Link href="/planner" className="hover:text-slate-900">
            Planner
          </Link>
          <Link href="/planner?demo=1" className="hover:text-slate-900">
            Demo
          </Link>
        </nav>
      </div>
    </footer>
  );
}
