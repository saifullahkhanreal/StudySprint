"use client";

import { Subject } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { confidenceColor, confidenceLabel, formatDate } from "@/lib/utils";

interface SubjectListProps {
  subjects: Subject[];
  onEdit: (id: string) => void;
  onRemove: (id: string) => void;
}

export function SubjectList({ subjects, onEdit, onRemove }: SubjectListProps) {
  if (subjects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-10 text-center">
        <p className="text-sm font-medium text-slate-600">
          No subjects yet
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Add your first subject using the form above.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {subjects.map((subject) => {
        const colors = confidenceColor(subject.confidence);
        return (
          <li
            key={subject.id}
            className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h4 className="truncate text-base font-semibold text-slate-900">
                    {subject.name}
                  </h4>
                  <Badge
                    tone="brand"
                    className={colors.bg + " " + colors.text + " " + colors.border}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
                    {confidenceLabel(subject.confidence)}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm text-slate-500">
                  Exam {formatDate(subject.examDate)}
                </p>
                {subject.weakTopics.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {subject.weakTopics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1 opacity-60 transition-opacity group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => onEdit(subject.id)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  aria-label={`Edit ${subject.name}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 20H8L18 10L14 6L4 16V20Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(subject.id)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove ${subject.name}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
