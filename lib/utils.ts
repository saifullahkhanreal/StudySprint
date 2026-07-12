import { ConfidenceLevel } from "./types";

export const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function todayISO(): string {
  return toDateISO(new Date());
}

export function toDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso: string, days: number): string {
  const date = parseDate(iso);
  date.setDate(date.getDate() + days);
  return toDateISO(date);
}

export function daysBetween(fromISO: string, toISO: string): number {
  const from = parseDate(fromISO).getTime();
  const to = parseDate(toISO).getTime();
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const date = parseDate(iso);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatDateLong(iso: string): string {
  if (!iso) return "—";
  const date = parseDate(iso);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function dayLabel(iso: string): string {
  const date = parseDate(iso);
  return DAY_LABELS[date.getDay()];
}

export function relativeDay(iso: string): string {
  const diff = daysBetween(todayISO(), iso);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff > 0) return `In ${diff} days`;
  return `${Math.abs(diff)} days ago`;
}

export function confidenceLabel(level: ConfidenceLevel): string {
  switch (level) {
    case 1:
      return "Lost";
    case 2:
      return "Shaky";
    case 3:
      return "Okay";
    case 4:
      return "Good";
    case 5:
      return "Confident";
  }
}

export function confidenceColor(level: ConfidenceLevel): {
  text: string;
  bg: string;
  border: string;
  dot: string;
} {
  switch (level) {
    case 1:
      return {
        text: "text-rose-700",
        bg: "bg-rose-50",
        border: "border-rose-200",
        dot: "bg-rose-500",
      };
    case 2:
      return {
        text: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-200",
        dot: "bg-orange-500",
      };
    case 3:
      return {
        text: "text-amber-700",
        bg: "bg-amber-50",
        border: "border-amber-200",
        dot: "bg-amber-500",
      };
    case 4:
      return {
        text: "text-emerald-700",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        dot: "bg-emerald-500",
      };
    case 5:
      return {
        text: "text-teal-700",
        bg: "bg-teal-50",
        border: "border-teal-200",
        dot: "bg-teal-500",
      };
  }
}

export function rankColor(rank: number): string {
  if (rank === 1) return "bg-brand-600 text-white";
  if (rank === 2) return "bg-brand-100 text-brand-700";
  if (rank === 3) return "bg-slate-200 text-slate-700";
  return "bg-slate-100 text-slate-500";
}

export function formatHours(hours: number): string {
  if (hours <= 0) return "0h";
  if (Number.isInteger(hours)) return `${hours}h`;
  return `${hours.toFixed(1)}h`;
}

export function generateId(): string {
  return `subj-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
