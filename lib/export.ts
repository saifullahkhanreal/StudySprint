import { PlanResult } from "./types";
import { formatDate, formatHours } from "./utils";

/**
 * Render the plan as a clean, portable plain-text document.
 * Works for both "Copy to clipboard" and "Download .txt".
 */
export function planToText(plan: PlanResult): string {
  const lines: string[] = [];

  lines.push("StudySprint — Revision Plan");
  lines.push("=".repeat(30));
  lines.push("");

  lines.push("Summary");
  lines.push(`  Subjects:        ${plan.summary.totalSubjects}`);
  lines.push(`  Weekly hours:    ${formatHours(plan.summary.weeklyHours)}`);
  lines.push(
    `  Next exam:       ${plan.summary.nextExamName} (in ${plan.summary.nextExamDays} days)`
  );
  lines.push(`  Subjects at risk: ${plan.summary.atRiskCount}`);
  lines.push("");

  lines.push("Priority Ranking");
  plan.priorityRanking.forEach((p) => {
    lines.push(
      `  ${p.score.toFixed(1).padStart(6)}  ${p.subjectName}  — exam ${formatDate(
        p.examDate
      )} (${p.daysUntilExam}d) · confidence ${p.confidence}/5 · ${p.weakTopicCount} weak topics · ${formatHours(
        p.weeklyHours
      )}/week`
    );
  });
  lines.push("");

  lines.push("Today's Tasks");
  if (plan.todayTasks.length === 0) {
    lines.push("  No sessions scheduled for today.");
  } else {
    plan.todayTasks.forEach((t) => {
      const focus =
        t.focusTopics.length > 0 ? ` — focus: ${t.focusTopics.join(", ")}` : "";
      lines.push(`  ${formatHours(t.hours).padStart(5)}  ${t.subjectName}${focus}`);
    });
  }
  lines.push("");

  lines.push("Weekly Schedule");
  plan.weeklySchedule.forEach((day) => {
    lines.push(`${day.dayKey}  (${formatHours(day.totalHours)})`);
    if (day.sessions.length === 0) {
      lines.push("  No sessions.");
    } else {
      day.sessions.forEach((s) => {
        const focus =
          s.focusTopics.length > 0 ? ` — ${s.focusTopics.join(", ")}` : "";
        lines.push(`  ${formatHours(s.hours).padStart(5)}  ${s.subjectName}${focus}`);
      });
    }
    lines.push("");
  });

  lines.push("Subjects");
  plan.subjects.forEach((s) => {
    lines.push(`  ${s.priorityRank}. ${s.name}`);
    lines.push(`     Exam:        ${formatDate(s.examDate)} (${s.daysUntilExam} days)`);
    lines.push(`     Confidence:  ${s.confidence}/5`);
    lines.push(`     Weak topics: ${s.weakTopics.join(", ") || "none"}`);
    lines.push(`     Weekly time: ${formatHours(s.weeklyHours)}`);
    lines.push("");
  });

  return lines.join("\n");
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
