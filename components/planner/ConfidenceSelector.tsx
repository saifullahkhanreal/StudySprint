"use client";

import { cn, confidenceLabel } from "@/lib/utils";
import { ConfidenceLevel } from "@/lib/types";

const LEVELS: ConfidenceLevel[] = [1, 2, 3, 4, 5];

const segmentClasses: Record<ConfidenceLevel, string> = {
  1: "bg-rose-500",
  2: "bg-orange-500",
  3: "bg-amber-500",
  4: "bg-emerald-500",
  5: "bg-teal-500",
};

interface ConfidenceSelectorProps {
  value: ConfidenceLevel;
  onChange: (value: ConfidenceLevel) => void;
  name?: string;
}

export function ConfidenceSelector({
  value,
  onChange,
  name,
}: ConfidenceSelectorProps) {
  return (
    <div>
      <div className="flex gap-1.5">
        {LEVELS.map((level) => {
          const active = level <= value;
          return (
            <button
              key={level}
              type="button"
              aria-label={`Confidence ${level} of 5, ${confidenceLabel(level)}`}
              aria-pressed={value === level}
              onClick={() => onChange(level)}
              className={cn(
                "h-11 flex-1 rounded-lg border transition-all",
                active
                  ? "border-transparent " + segmentClasses[level]
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100"
              )}
            />
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-slate-400">1 · Lost</span>
        <span className="font-medium text-slate-700">
          {confidenceLabel(value)} · {value}/5
        </span>
        <span className="text-slate-400">5 · Confident</span>
      </div>
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
