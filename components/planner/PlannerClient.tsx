"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, TextInput } from "@/components/ui/Input";
import { ConfidenceSelector } from "@/components/planner/ConfidenceSelector";
import { WeakTopicInput } from "@/components/planner/WeakTopicInput";
import { SubjectList } from "@/components/planner/SubjectList";
import { Logo } from "@/components/ui/Logo";
import {
  ConfidenceLevel,
  PlannerState,
  Subject,
} from "@/lib/types";
import {
  generateId,
  todayISO,
  confidenceColor,
  confidenceLabel,
} from "@/lib/utils";
import { loadPlanState, savePlanState } from "@/lib/storage";
import sampleData from "@/data/sample.json";

const EMPTY_SUBJECT = {
  name: "",
  examDate: "",
  confidence: 3 as ConfidenceLevel,
  weakTopics: [] as string[],
};

export function PlannerClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDemo = searchParams.get("demo") === "1";

  const [dailyHours, setDailyHours] = useState<number>(4);
  const [startDate, setStartDate] = useState<string>("");
  const [subjects, setSubjects] = useState<Subject[]>([]);

  // Form draft state
  const [draftName, setDraftName] = useState("");
  const [draftExamDate, setDraftExamDate] = useState("");
  const [draftConfidence, setDraftConfidence] = useState<ConfidenceLevel>(3);
  const [draftWeakTopics, setDraftWeakTopics] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  // Load saved state OR sample demo data on mount.
  useEffect(() => {
    if (loaded) return;
    let initial: PlannerState | null = isDemo ? null : loadPlanState();

    if (!initial) {
      initial = {
        config: { dailyHours: 4, startDate: "" },
        subjects: [],
      };
    }

    if (isDemo) {
      // Deep clone sample data so editing the demo doesn't mutate the import.
      initial = JSON.parse(JSON.stringify(sampleData)) as PlannerState;
    }

    setDailyHours(initial.config.dailyHours);
    setStartDate(initial.config.startDate || "");
    setSubjects(initial.subjects);
    setLoaded(true);
  }, [isDemo, loaded]);

  // Persist on every change after initial load.
  useEffect(() => {
    if (!loaded) return;
    savePlanState({
      config: { dailyHours, startDate },
      subjects,
    });
  }, [loaded, dailyHours, startDate, subjects]);

  const isEditing = editingId !== null;
  const minExamDate = useMemo(() => todayISO(), []);

  function resetDraft() {
    setDraftName("");
    setDraftExamDate("");
    setDraftConfidence(3);
    setDraftWeakTopics([]);
    setEditingId(null);
    setErrors({});
  }

  function handleAddOrUpdate() {
    const nextErrors: Record<string, string> = {};
    if (!draftName.trim()) nextErrors.name = "Enter a subject name.";
    if (!draftExamDate) nextErrors.examDate = "Pick an exam date.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (isEditing && editingId) {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === editingId
            ? {
                ...s,
                name: draftName.trim(),
                examDate: draftExamDate,
                confidence: draftConfidence,
                weakTopics: draftWeakTopics,
              }
            : s
        )
      );
    } else {
      const newSubject: Subject = {
        id: generateId(),
        name: draftName.trim(),
        examDate: draftExamDate,
        confidence: draftConfidence,
        weakTopics: draftWeakTopics,
      };
      setSubjects((prev) => [...prev, newSubject]);
    }
    resetDraft();
  }

  function handleEdit(id: string) {
    const subject = subjects.find((s) => s.id === id);
    if (!subject) return;
    setEditingId(id);
    setDraftName(subject.name);
    setDraftExamDate(subject.examDate);
    setDraftConfidence(subject.confidence);
    setDraftWeakTopics(subject.weakTopics);
    setErrors({});
    // Scroll to form for visibility
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleRemove(id: string) {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (editingId === id) resetDraft();
  }

  function handleGenerate() {
    if (subjects.length === 0) {
      setErrors({ generate: "Add at least one subject before generating a plan." });
      return;
    }
    savePlanState({
      config: { dailyHours, startDate },
      subjects,
    });
    router.push("/plan");
  }

  const totalWeeklyHours = dailyHours * 7;
  const draftColors = confidenceColor(draftConfidence);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:inline"
            >
              Home
            </Link>
            <Button
              size="sm"
              onClick={handleGenerate}
              disabled={subjects.length === 0}
            >
              Generate plan
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Build your revision plan
          </h1>
          <p className="mt-2 text-slate-600">
            Add your subjects, exam dates, and confidence levels. StudySprint
            will turn them into a prioritized weekly schedule.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* Left: form column */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-base font-semibold text-slate-900">
                Study availability
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                How much time can you realistically study each day?
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field
                  label="Daily study hours"
                  htmlFor="dailyHours"
                  hint="Used to distribute sessions across the week."
                >
                  <TextInput
                    id="dailyHours"
                    type="number"
                    min={1}
                    max={12}
                    step={0.5}
                    value={dailyHours}
                    onChange={(e) =>
                      setDailyHours(
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                  />
                </Field>
                <Field
                  label="Start studying from"
                  htmlFor="startDate"
                  hint="Defaults to today."
                >
                  <TextInput
                    id="startDate"
                    type="date"
                    value={startDate}
                    min={minExamDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    placeholder="Today"
                  />
                </Field>
              </div>
              <div className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
                That&apos;s{" "}
                <span className="font-semibold">
                  {totalWeeklyHours} hours
                </span>{" "}
                of study time to distribute this week.
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  {isEditing ? "Edit subject" : "Add a subject"}
                </h2>
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetDraft}
                    className="text-sm font-medium text-slate-500 hover:text-slate-900"
                  >
                    Cancel edit
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <Field label="Subject name" htmlFor="subjectName">
                  <TextInput
                    id="subjectName"
                    placeholder="e.g. Organic Chemistry"
                    value={draftName}
                    invalid={!!errors.name}
                    onChange={(e) => setDraftName(e.target.value)}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-600">{errors.name}</p>
                  )}
                </Field>

                <Field label="Exam date" htmlFor="examDate">
                  <TextInput
                    id="examDate"
                    type="date"
                    min={minExamDate}
                    value={draftExamDate}
                    invalid={!!errors.examDate}
                    onChange={(e) => setDraftExamDate(e.target.value)}
                  />
                  {errors.examDate && (
                    <p className="text-xs text-rose-600">{errors.examDate}</p>
                  )}
                </Field>

                <Field
                  label="Confidence level"
                  hint="How confident are you in this subject right now?"
                >
                  <ConfidenceSelector
                    value={draftConfidence}
                    onChange={(v) => setDraftConfidence(v)}
                  />
                </Field>

                <Field
                  label="Weak topics"
                  hint="Press Enter or comma to add each topic."
                >
                  <WeakTopicInput
                    topics={draftWeakTopics}
                    onChange={setDraftWeakTopics}
                  />
                </Field>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-sm text-slate-500">
                    Confidence:{" "}
                    <span className={`font-medium ${draftColors.text}`}>
                      {confidenceLabel(draftConfidence)}
                    </span>
                  </div>
                  <Button onClick={handleAddOrUpdate}>
                    {isEditing ? "Save changes" : "Add subject"}
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: subject list + generate */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Your subjects
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {subjects.length === 0
                      ? "Add subjects to see them here."
                      : `${subjects.length} subject${
                          subjects.length === 1 ? "" : "s"
                        } added.`}
                  </p>
                </div>
                {subjects.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSubjects([])}
                    className="text-sm font-medium text-slate-500 hover:text-rose-600"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="mt-5">
                <SubjectList
                  subjects={subjects}
                  onEdit={handleEdit}
                  onRemove={handleRemove}
                />
              </div>
            </Card>

            <Card className="border-brand-200 bg-gradient-to-br from-brand-50 to-white p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Ready to plan?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Generate a prioritized weekly schedule from your subjects.
              </p>
              {errors.generate && (
                <p className="mt-3 text-sm text-rose-600">{errors.generate}</p>
              )}
              <div className="mt-4">
                <Button
                  size="lg"
                  onClick={handleGenerate}
                  disabled={subjects.length === 0}
                  className="w-full"
                >
                  Generate study plan
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12H19M19 12L13 6M19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
