import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav className="flex items-center gap-3">
          <Link
            href="/planner"
            className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:inline"
          >
            How it works
          </Link>
          <Link href="/planner">
            <Button size="sm">Start planning</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
