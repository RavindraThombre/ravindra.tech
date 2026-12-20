"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Layers3,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";
import {
  Backdrop,
  blurUp,
  Depth,
  Dolly,
  ease,
  flipUp,
  Magnetic,
  RimLight,
  Section,
  stagger,
  TiltCard,
  useReducedMotion,
  useReveal,
  type BackdropLayer,
} from "../MotionKit";

/* ------------------------------------------------------------------ */
/*  Content — edit here                                               */
/* ------------------------------------------------------------------ */

const bio = [
  "I'm a full-stack engineer who enjoys owning a feature end to end — shaping the interface, designing the API behind it and getting the data model right.",
  "My work spans configurable business systems, workflow tools and learning platforms. Outside of work I build and ship my own products — BlueCloudMentor and eChhatra — which keeps me close to what users actually need.",
];

const principles = [
  {
    icon: Layers3,
    title: "Think in systems",
    text: "Clear boundaries between UI, API and data so features stay easy to change.",
  },
  {
    icon: ShieldCheck,
    title: "Ship reliable code",
    text: "Typed, tested and readable — code the next developer can trust.",
  },
  {
    icon: MessagesSquare,
    title: "Stay close to users",
    text: "Understand the problem first, then pick the simplest thing that solves it.",
  },
];

type Entry = {
  type: "work" | "edu";
  /** Leave empty to hide the date */
  period?: string;
  title: string;
  org: string;
  text: string;
  tags?: string[];
  current?: boolean;
};

// Newest first. Check every title, date, description and tag below.
const journey: Entry[] = [
  {
    type: "work",
    period: "Jun 2025 — Present",
    title: "Software Engineer",
    org: "Juno Software Solution · Pune",
    text: "Building full-stack features across web applications, APIs and business workflows.",
    tags: ["React", "Next.js", "Spring Boot"],
    current: true,
  },
  {
    type: "edu",
    period: "", // TODO: e.g. "2022 — 2024"
    title: "Master of Computer Applications",
    org: "Sinhgad Institute of Management",
    text: "Software engineering, databases and application development.",
  },
  {
    type: "work",
    period: "2021 — 2022",
    title: "Developer",
    org: "Aloha Technology",
    text: "Started my professional journey building and maintaining web applications.",
    tags: ["JavaScript", "MySQL"],
  },
];

const facts = [
  { label: "Based in", value: "Pune, India" },
  { label: "Focus", value: "Full-stack web" },
  { label: "Building since", value: "2021" },
];

/** Out-of-focus depth around the content. Higher depth = closer to the lens. */
const backdrop: BackdropLayer[] = [
  { kind: "beam", depth: 0.25, className: "right-[6%] top-[-6%] h-[70%] w-24" },
  { kind: "pane", depth: 0.45, className: "right-[-7%] top-[4%] h-60 w-80" },
  { kind: "pane", depth: 1.3, className: "bottom-[-4%] left-[-9%] h-72 w-96" },
];

/* ------------------------------------------------------------------ */

export default function AboutSection() {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.2);

  // Timeline line fills as you scroll through it
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineFill = useSpring(scrollYProgress, { stiffness: 55, damping: 20 });

  return (
    <Section id="about" className="pb-12 pt-10 sm:pb-16 sm:pt-12">
      <Backdrop layers={backdrop} />

      {/* Hairline divider + ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-[var(--border)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-24 -z-20 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[120px]"
      />

      <div className="container-width mx-auto grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* ---------------- LEFT (sticky on desktop) ---------------- */}
        <motion.div
          variants={stagger(0.09)}
          {...reveal}
          className="min-w-0 lg:sticky lg:top-28 lg:self-start"
        >
          <motion.p
            variants={blurUp}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500"
          >
            <motion.span
              aria-hidden="true"
              className="h-px w-8 origin-left bg-violet-500/60"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.2 }}
            />
            About me
          </motion.p>

          <motion.h2
            variants={flipUp}
            style={{ transformOrigin: "50% 100%" }}
            className="mt-5 max-w-[18ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]"
          >
            Engineer by trade,{" "}
            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
              product builder
            </span>{" "}
            at heart.
          </motion.h2>

          <motion.div
            variants={blurUp}
            className="mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-[var(--muted)]"
          >
            {bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </motion.div>

          {/* Quick facts — 3D tilt panel */}
          <motion.div variants={flipUp} className="mt-8 max-w-xl">
            <TiltCard
              max={5}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-500/[0.07]"
            >
              <RimLight />
              <dl className="grid grid-cols-3 divide-x divide-[var(--border)]">
                {facts.map((f) => (
                  <Depth key={f.label} z={18} className="px-4 py-4 sm:px-5">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                      {f.value}
                    </dd>
                  </Depth>
                ))}
              </dl>
            </TiltCard>
          </motion.div>

          {/* Principles — icon spins in 3D on hover */}
          <motion.ul
            variants={stagger(0.1)}
            className="mt-8 max-w-xl space-y-1"
          >
            {principles.map(({ icon: Icon, title, text }) => (
              <motion.li
                key={title}
                variants={blurUp}
                className="group -mx-3 flex gap-4 rounded-xl p-3 transition-colors duration-300 hover:bg-[var(--surface)]"
              >
                <span className="[perspective:400px]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-violet-500 transition-all duration-700 [transform-style:preserve-3d] group-hover:border-violet-500/50 group-hover:bg-violet-500 group-hover:text-white group-hover:[transform:rotateY(360deg)] motion-reduce:transition-none motion-reduce:group-hover:[transform:none]">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    {title}
                  </p>
                  <p className="mt-0.5 text-sm leading-6 text-[var(--muted)]">
                    {text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ---------------- RIGHT: Journey timeline ---------------- */}
        <div className="min-w-0">
          <motion.div
            variants={blurUp}
            {...reveal}
            className="mb-6 flex items-end justify-between gap-4"
          >
            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              My journey
            </h3>
            <span className="font-mono text-xs text-[var(--muted)]">
              experience · education
            </span>
          </motion.div>

          <ol ref={timelineRef} className="relative">
            {/* Base line + scroll-linked fill */}
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[17px] top-2 w-px bg-[var(--border)]"
            />
            <motion.span
              aria-hidden="true"
              className="absolute bottom-2 left-[17px] top-2 w-px origin-top bg-gradient-to-b from-violet-500 via-indigo-500 to-sky-500"
              style={reduce ? undefined : { scaleY: lineFill }}
            />

            {journey.map((entry) => {
              const Icon = entry.type === "work" ? Briefcase : GraduationCap;
              return (
                <li
                  key={entry.title + entry.org}
                  className="relative pb-6 pl-14 last:pb-0"
                >
                  {/* Node */}
                  <span
                    className={`absolute left-0 top-5 z-10 grid h-9 w-9 place-items-center rounded-full border bg-[var(--background)] ${
                      entry.current
                        ? "border-violet-500 text-violet-500"
                        : "border-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {entry.current && !reduce && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full border border-violet-500/50"
                      />
                    )}
                    <Icon size={15} aria-hidden="true" />
                  </span>

                  {/* Card: comes out of depth on scroll, tilts and catches rim light */}
                  <Dolly turn={14}>
                    <TiltCard
                      max={6}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-[border-color,box-shadow] duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/[0.08]"
                    >
                      <RimLight />
                      <article className="p-5 sm:p-6">
                        <Depth
                          z={14}
                          className="flex flex-wrap items-center gap-x-3 gap-y-2"
                        >
                          {entry.period && (
                            <span className="font-mono text-xs text-[var(--muted)]">
                              {entry.period}
                            </span>
                          )}
                          {entry.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Current
                            </span>
                          )}
                        </Depth>

                        <Depth z={30}>
                          <h4
                            className={`${entry.period || entry.current ? "mt-2" : ""} text-base font-semibold text-[var(--foreground)]`}
                          >
                            {entry.title}
                          </h4>
                          <p className="text-sm font-medium text-violet-500">
                            {entry.org}
                          </p>
                        </Depth>

                        <Depth z={18}>
                          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                            {entry.text}
                          </p>
                        </Depth>

                        {entry.tags && (
                          <Depth z={24}>
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {entry.tags.map((t) => (
                                <li
                                  key={t}
                                  className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                                >
                                  {t}
                                </li>
                              ))}
                            </ul>
                          </Depth>
                        )}
                      </article>
                    </TiltCard>
                  </Dolly>
                </li>
              );
            })}
          </ol>

          <motion.div variants={blurUp} {...reveal} className="ml-14 mt-6">
            <Magnetic strength={0.3}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold !text-[var(--foreground)] transition-colors hover:border-violet-500/50 hover:!text-violet-500"
              >
                See what I&apos;ve built
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
