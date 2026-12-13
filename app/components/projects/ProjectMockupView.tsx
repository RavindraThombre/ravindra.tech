"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BookOpen, Lock } from "lucide-react";
import type { ProjectMockup } from "./Project";

/* ------------------------------------------------------------------ */
/*  Browser frame                                                     */
/* ------------------------------------------------------------------ */

export function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[inherit] bg-[var(--background)]">
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-[var(--background)] px-2.5 py-1 font-mono text-[10px] text-[var(--muted)]">
          <Lock size={9} aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className="relative aspect-[16/10]">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  LMS                                                               */
/* ------------------------------------------------------------------ */

function LmsMockup() {
  const courses = [
    {
      name: "Salesforce Administrator",
      color: "from-violet-500 to-indigo-500",
      p: 72,
      lessons: "18/25",
    },
    {
      name: "Platform Developer I",
      color: "from-sky-500 to-cyan-500",
      p: 45,
      lessons: "9/20",
    },
    {
      name: "Sales Cloud Consultant",
      color: "from-emerald-500 to-teal-500",
      p: 90,
      lessons: "27/30",
    },
  ];
  return (
    <div className="absolute inset-0 flex text-[10px]">
      {/* Sidebar */}
      <aside className="hidden w-[24%] flex-col gap-2 border-r border-[var(--border)] bg-[var(--surface)] p-3 sm:flex">
        <div className="mb-2 flex items-center gap-1.5 font-semibold text-[var(--foreground)]">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-violet-500 text-white">
            <BookOpen size={11} aria-hidden="true" />
          </span>
          BlueCloudMentor
        </div>
        {["Dashboard", "My courses", "Assessments", "Certificates"].map(
          (l, i) => (
            <div
              key={l}
              className={`rounded-md px-2 py-1.5 ${
                i === 1
                  ? "bg-violet-500/15 font-medium text-violet-500"
                  : "text-[var(--muted)]"
              }`}
            >
              {l}
            </div>
          ),
        )}
      </aside>

      {/* Content */}
      <div className="flex-1 space-y-2.5 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[var(--foreground)]">
            My courses
          </p>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-medium text-emerald-600 dark:text-emerald-400">
            3 in progress
          </span>
        </div>
        {courses.map((c, i) => (
          <div
            key={c.name}
            className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5"
          >
            <span
              className={`h-9 w-12 shrink-0 rounded-md bg-gradient-to-br ${c.color}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2">
                <span className="truncate font-medium text-[var(--foreground)]">
                  {c.name}
                </span>
                <span className="text-[var(--muted)]">{c.lessons}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${c.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${c.p}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.2,
                    delay: 0.3 + i * 0.15,
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectMockupView({ kind }: { kind: ProjectMockup }) {
  return (
    <BrowserFrame url="bluecloudmentor/dashboard">
      {kind === "lms" && <LmsMockup />}
    </BrowserFrame>
  );
}
