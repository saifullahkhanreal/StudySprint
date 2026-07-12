"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PlanResult } from "@/lib/types";
import { planToText, downloadTextFile } from "@/lib/export";

interface ExportBarProps {
  plan: PlanResult;
}

export function ExportBar({ plan }: ExportBarProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = planToText(plan);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for environments without clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // give up silently
      }
      document.body.removeChild(textarea);
    }
  }

  function handleDownload() {
    const text = planToText(plan);
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(`studysprint-plan-${date}.txt`, text);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" size="sm" onClick={handleCopy}>
        {copied ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13L9 17L19 7"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect
                x="8"
                y="8"
                width="12"
                height="12"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16 8V6C16 4.89543 15.1046 4 14 4H6C4.89543 4 4 4.89543 4 6V14C4 15.1046 4.89543 16 6 16H8"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            Copy plan
          </>
        )}
      </Button>
      <Button variant="secondary" size="sm" onClick={handleDownload}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3V15M12 15L7 10M12 15L17 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        Export .txt
      </Button>
    </div>
  );
}
