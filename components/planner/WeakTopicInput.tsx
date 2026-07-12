"use client";

import { useState, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

interface WeakTopicInputProps {
  topics: string[];
  onChange: (topics: string[]) => void;
}

export function WeakTopicInput({ topics, onChange }: WeakTopicInputProps) {
  const [draft, setDraft] = useState("");

  function addTopic(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (topics.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...topics, trimmed]);
    setDraft("");
  }

  function removeTopic(topic: string) {
    onChange(topics.filter((t) => t !== topic));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTopic(draft);
    }
    if (e.key === "Backspace" && draft === "" && topics.length > 0) {
      removeTopic(topics[topics.length - 1]);
    }
  }

  return (
    <div className="rounded-xl border border-slate-300 bg-white p-2.5 focus-within:border-brand-500">
      <div className="flex flex-wrap items-center gap-1.5">
        {topics.map((topic) => (
          <span
            key={topic}
            className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
          >
            {topic}
            <button
              type="button"
              onClick={() => removeTopic(topic)}
              className="text-slate-400 hover:text-slate-700"
              aria-label={`Remove ${topic}`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addTopic(draft)}
          placeholder={
            topics.length === 0
              ? "Type a topic and press Enter…"
              : "Add another…"
          }
          className={cn(
            "min-w-[10rem] flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          )}
        />
      </div>
    </div>
  );
}
