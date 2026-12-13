"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Download,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Depth, Magnetic, Section, TiltCard } from "../MotionKit";

/* ------------------------------------------------------------------ */
/*  Content — edit everything here, the markup below reads from it     */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Ravindra Thombre",
  initials: "RT",
  role: "Full-Stack Software Engineer",
  company: "Juno Software Solution",
  location: "Pune, India",
  status: "Open to new opportunities",
  resumeHref: "/resume.pdf", // put your PDF in /public/resume.pdf
  github: "https://github.com/RavindraThombre",
  linkedin: "https://www.linkedin.com/in/ravindra-thombre-3823371ba/",
};

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Spring Boot",
  "PostgreSQL",
];

const featured = {
  label: "Latest build",
  title: "eChhatra",
  meta: "e-learning platform for students and teachers",
  href: "#projects",
};

type Tone = "kw" | "var" | "prop" | "str" | "punc" | "com";
type Token = { t: string; c: Tone };

const codeLines: Token[][] = [
  [{ t: "// profile.ts", c: "com" }],
  [
    { t: "export const ", c: "kw" },
    { t: "ravindra", c: "var" },
    { t: " = {", c: "punc" },
  ],
  [
    { t: "  role", c: "prop" },
    { t: ": ", c: "punc" },
    { t: '"Full-Stack Engineer"', c: "str" },
    { t: ",", c: "punc" },
  ],
  [
    { t: "  frontend", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"React"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"Next.js"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  backend", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"Node.js"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"Spring Boot"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  data", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"PostgreSQL"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"MySQL"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  ships", c: "prop" },
    { t: ": ", c: "punc" },
    { t: '"UI → API → database"', c: "str" },
    { t: ",", c: "punc" },
  ],
  [
    { t: "  available", c: "prop" },
    { t: ": ", c: "punc" },
    { t: "true", c: "kw" },
    { t: ",", c: "punc" },
  ],
  [{ t: "};", c: "punc" }],
];

const toneClass: Record<Tone, string> = {
  kw: "text-violet-500 dark:text-violet-400",
  var: "text-sky-600 dark:text-sky-400",
  prop: "text-[var(--foreground)]",
  str: "text-emerald-600 dark:text-emerald-400",
  punc: "text-[var(--muted)]",
  com: "text-[var(--muted)] italic opacity-70",
};

/* ------------------------------------------------------------------ */
/*  Motion                                                            */
/* ------------------------------------------------------------------ */

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ------------------------------------------------------------------ */

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="home"
      className="flex items-center pb-14 pt-24 sm:pb-16 sm:pt-28"
    >
      {/* ---------- Background ---------- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30
        bg-[radial-gradient(ellipse_80%_60%_at_15%_0%,var(--hero-glow),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20
        opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 80%)",
        }}
      />

      <div
        className="container-width relative mx-auto grid w-full min-w-0
        items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
      >
        {/* ---------- LEFT ---------- */}
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="visible"
          className="min-w-0"
        >
          {/* Status pill */}
          <motion.div variants={item}>
            <span
              className="inline-flex max-w-full items-center gap-2 rounded-full
              border border-emerald-500/25 bg-emerald-500/[0.07] py-1.5 pl-2.5 pr-3.5
              text-xs font-medium text-emerald-700 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{profile.status}</span>
            </span>
          </motion.div>

          {/* Name line */}
          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full
              bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold
              text-white ring-4 ring-violet-500/10"
            >
              {profile.initials}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {profile.name}
              </p>
              <p className="text-xs text-[var(--muted)]">{profile.role}</p>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="mt-6 max-w-[17ch] text-[clamp(2.15rem,4.4vw,3.6rem)]
            font-bold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)]"
          >
            <span className="sr-only">{profile.name}, </span>I build web
            products that are{" "}
            <span className="relative whitespace-nowrap">
              <span
                className="bg-gradient-to-r from-violet-500 to-indigo-500
                bg-clip-text text-transparent"
              >
                fast & reliable
              </span>
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-violet-500/60"
              >
                <motion.path
                  d="M2 8 C 60 2, 160 2, 218 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
                />
              </motion.svg>
            </span>
            .
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            variants={item}
            className="mt-6 max-w-[34rem] text-[15px] leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
          >
            Full-stack engineer working across React, Next.js and Spring Boot. I
            take ideas from interface to API to database — and care about the
            details that make software pleasant to use.
          </motion.p>

          {/* Meta */}
          <motion.ul
            variants={item}
            className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]"
          >
            <li className="flex items-center gap-2">
              <Briefcase
                size={15}
                aria-hidden="true"
                className="text-violet-500"
              />
              <span>
                Currently at{" "}
                <span className="font-medium text-[var(--foreground)]">
                  {profile.company}
                </span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin
                size={15}
                aria-hidden="true"
                className="text-violet-500"
              />
              {profile.location}
            </li>
          </motion.ul>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.3}>
              <motion.a
                href="#projects"
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden
              rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600
              px-5 py-3 text-sm font-semibold !text-white
              shadow-lg shadow-violet-600/25 ring-1 ring-inset ring-white/15
              transition-shadow hover:shadow-xl hover:shadow-violet-600/35
              before:absolute before:inset-0 before:-translate-x-full
              before:bg-gradient-to-r before:from-transparent before:via-white/25
              before:to-transparent before:transition-transform before:duration-700
              hover:before:translate-x-full
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-violet-500 focus-visible:ring-offset-2
              focus-visible:ring-offset-[var(--background)]"
              >
                <span className="relative">View my work</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="relative transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </motion.a>
            </Magnetic>

            <Magnetic strength={0.3}>
              <motion.a
                href={profile.resumeHref}
                download
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-xl border
              border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm
              font-semibold text-[var(--foreground)] transition-colors
              hover:border-violet-500/60
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-violet-500 focus-visible:ring-offset-2
              focus-visible:ring-offset-[var(--background)]"
              >
                <Download
                  size={16}
                  aria-hidden="true"
                  className="text-[var(--muted)] transition-colors group-hover:text-violet-500"
                />
                Résumé
              </motion.a>
            </Magnetic>

            <span
              aria-hidden="true"
              className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block"
            />

            <div className="flex items-center gap-2">
              <Magnetic strength={0.35}>
                <SocialLink href={profile.github} label="GitHub profile">
                  <FaGithub size={18} />
                </SocialLink>
              </Magnetic>
              <Magnetic strength={0.35}>
                <SocialLink href={profile.linkedin} label="LinkedIn profile">
                  <FaLinkedin size={18} />
                </SocialLink>
              </Magnetic>
            </div>
          </motion.div>

          {/* Stack */}
          <motion.div variants={item} className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Daily stack
            </p>
            <ul className="mt-3 flex max-w-xl flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--border)]
                  bg-[var(--surface)] px-2.5 py-1 font-mono text-xs
                  text-[var(--foreground)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* ---------- RIGHT ---------- */}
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

          {/* Featured project chip */}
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
            className="group absolute -bottom-5 left-4 flex items-center gap-3
            rounded-xl border border-[var(--border)] bg-[var(--surface)]
            py-2.5 pl-2.5 pr-4 shadow-xl transition-colors
            hover:border-violet-500/50 sm:left-auto sm:right-6 lg:-right-6"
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
        </motion.div>
      </div>
    </Section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-xl border
      border-[var(--border)] text-[var(--muted)] transition-all duration-300
      hover:-translate-y-0.5 hover:border-violet-500/60 hover:text-[var(--foreground)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {children}
    </a>
  );
}
