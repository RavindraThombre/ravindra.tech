"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Depth, TiltCard } from "../../MotionKit";
import { codeLines, featured, type Tone } from "./heroConfig";

const toneClass: Record<Tone, string> = {
  kw: "text-violet-500 dark:text-violet-400",
  var: "text-sky-600 dark:text-sky-400",
  prop: "text-[var(--foreground)]",
  str: "text-emerald-600 dark:text-emerald-400",
  punc: "text-[var(--muted)]",
  com: "text-[var(--muted)] italic opacity-70",
};

/** The original code window. Shown for reduced motion, no WebGL or a 3D error. */
export default function HeroFallback() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full min-w-0 max-w-[480px] [perspective:1200px]"
    >
      {/* Soft glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem]
            bg-gradient-to-br from-violet-500/20 via-indigo-500/10 to-sky-500/15 blur-3xl"
      />

      <TiltCard
        max={6}
        className="rounded-2xl border border-[var(--border)]
            bg-[var(--surface)] shadow-2xl shadow-indigo-950/15"
      >
        {/* Gradient hairline on top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r
              from-transparent via-violet-500/70 to-transparent"
        />

        {/* Title bar */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 gap-1 font-mono text-[11px]">
            <span className="rounded-md bg-[var(--surface-secondary)] px-2.5 py-1 text-[var(--foreground)]">
              profile.ts
            </span>
            <span className="hidden px-2.5 py-1 text-[var(--muted)] sm:inline">
              projects.ts
            </span>
          </div>
        </div>

        {/* Code */}
        <Depth z={24}>
          <pre
            className="overflow-x-auto px-4 py-5 font-mono text-[12px] leading-6 sm:px-5 sm:text-[13px] sm:leading-7"
            aria-label="Profile summary written as code"
          >
            <code>
              {codeLines.map((line, i) => (
                <motion.span
                  key={i}
                  className="flex"
                  initial={reduce ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.55 + i * 0.07,
                    duration: 0.35,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="mr-4 w-5 shrink-0 select-none text-right text-[var(--muted)] opacity-40"
                  >
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">
                    {line.map((tok, j) => (
                      <span key={j} className={toneClass[tok.c]}>
                        {tok.t}
                      </span>
                    ))}
                  </span>
                </motion.span>
              ))}
            </code>
          </pre>
        </Depth>

        {/* Terminal footer */}
        <div className="rounded-b-2xl border-t border-[var(--border)] bg-[var(--background)] px-4 py-3 font-mono text-[11px] sm:px-5 sm:text-xs">
          <p className="text-[var(--muted)]">
            <span className="text-violet-500">❯</span> npm run ship
          </p>
          <motion.p
            className="mt-1 text-emerald-600 dark:text-emerald-400"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 1.4 }}
          >
            ✓ Ideas compiled into products
            {!reduce && (
              <span className="ml-1 inline-block animate-pulse text-[var(--muted)]">
                ▍
              </span>
            )}
          </motion.p>
        </div>
      </TiltCard>

      <FeaturedChip className="absolute -bottom-5 left-4 sm:left-auto sm:right-6 lg:-right-6" />
    </motion.div>
  );
}

/** "Latest build" chip, shared by the fallback and the 3D hero. */
export function FeaturedChip({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={featured.href}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0] }}
      transition={
        reduce
          ? undefined
          : {
              opacity: { delay: 1.2, duration: 0.4 },
              y: {
                delay: 1.6,
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
      className={`group flex items-center gap-3
            rounded-xl border border-[var(--border)] bg-[var(--surface)]
            py-2.5 pl-2.5 pr-4 shadow-xl transition-colors
            hover:border-violet-500/50
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
            ${className}`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-500/10 text-violet-500">
        <ArrowUpRight
          size={17}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          {featured.label}
        </span>
        <span className="block text-sm font-semibold text-[var(--foreground)]">
          {featured.title}
        </span>
        <span className="block text-[11px] text-[var(--muted)]">
          {featured.meta}
        </span>
      </span>
    </motion.a>
  );
}
