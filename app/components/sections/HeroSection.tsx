"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
  Terminal,
  Database,
  Globe2,
  CheckCircle2,
  Braces,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Microservices",
];

const developmentFocus = [
  "Modern web applications",
  "Backend & API development",
  "Business workflow automation",
  "Digital product development",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen scroll-mt-2
      items-center overflow-hidden sm:pb-20 sm:pt-36"
    >
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20
        bg-[radial-gradient(ellipse_at_top_left,var(--hero-glow),transparent_55%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20
        -z-10 h-[400px] w-[400px] rounded-full
        bg-violet-500/10 blur-[130px]"
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40
        -z-10 h-[450px] w-[450px] rounded-full
        bg-cyan-500/10 blur-[140px]"
        animate={shouldReduceMotion ? {} : { x: [0, 35, 0], y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Decorative grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10
        opacity-[0.035] dark:opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div
        className="container-width relative mx-auto grid min-w-0
      items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12"
      >
        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0 space-y-7"
        >
          {/* Availability badge */}
          <motion.div variants={itemVariants}>
            <div
              className="inline-flex max-w-full items-center gap-2.5
              rounded-full border border-[var(--border)]
              bg-[var(--surface)]/80 px-4 py-2
              shadow-sm backdrop-blur-xl"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span
                  className="absolute inline-flex h-full w-full
                animate-ping rounded-full bg-emerald-500 opacity-40"
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5
                rounded-full bg-emerald-500"
                />
              </span>

              <span
                className="truncate text-[11px] font-bold
              uppercase tracking-[0.12em] text-[var(--muted)]
              sm:text-xs"
              >
                Full-Stack Developer & Product Builder
              </span>

              <Sparkles size={14} className="shrink-0 text-violet-500" />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div variants={itemVariants} className="space-y-4">
            <p
              className="text-base font-medium text-[var(--muted)]
            sm:text-lg"
            >
              Hello, I&apos;m
            </p>

            <h1
              className="text-[clamp(2.3rem,5vw,4.5rem)]
  font-extrabold leading-[1.08] tracking-[-0.045em]
  text-[var(--foreground)]"
            >
              Ravindra
              <br />
              <span
                className="bg-gradient-to-r from-violet-500
    via-indigo-500 to-cyan-500 bg-clip-text
    text-transparent"
              >
                Thombre.
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className="h-1 w-12 rounded-full
              bg-gradient-to-r from-violet-500 to-cyan-500"
              />

              <h2
                className="text-lg font-semibold tracking-tight
              text-[var(--foreground)] sm:text-xl"
              >
                Full-Stack Software Developer
              </h2>
            </div>

            <p
              className="max-w-xl text-base leading-8
            text-[var(--muted)] sm:text-lg"
            >
              I design and develop scalable web applications, intelligent
              workflows and modern digital products. From intuitive frontend
              experiences to robust backend architecture, I turn ideas into
              real-world software.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center
              gap-2.5 rounded-xl bg-gradient-to-r
              from-violet-600 to-indigo-600 px-6 py-3.5
              text-sm font-bold text-white shadow-lg
              shadow-violet-600/20 transition-shadow
              hover:shadow-xl hover:shadow-violet-600/30
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-violet-500 focus-visible:ring-offset-2"
            >
              Explore My Work
              <ArrowRight
                size={17}
                className="transition-transform duration-300
                group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center
              justify-center gap-2 rounded-xl border
              border-[var(--border)] bg-[var(--surface)]
              px-6 py-3.5 text-sm font-semibold
              text-[var(--foreground)] transition-all
              duration-300 hover:border-violet-500
              hover:text-violet-500"
            >
              Let&apos;s Connect
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5"
              />
            </motion.a>
          </motion.div>

          {/* Technology stack */}
          <motion.div variants={itemVariants} className="space-y-4 pt-2">
            <div className="flex items-center gap-3">
              <span
                className="text-[11px] font-bold uppercase
              tracking-[0.2em] text-[var(--muted)]"
              >
                Tech Stack
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>

            <div className="flex max-w-xl flex-wrap gap-2">
              {technologies.map((technology, index) => (
                <motion.span
                  key={technology}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : 0.5 + index * 0.07,
                    duration: 0.35,
                  }}
                  whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.05 }}
                  className="cursor-default rounded-lg border
                  border-[var(--border)] bg-[var(--surface)]
                  px-3.5 py-2 text-xs font-semibold
                  text-[var(--foreground)] shadow-sm
                  transition-colors hover:border-violet-500
                  hover:text-violet-500 sm:text-sm"
                >
                  {technology}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4
            border-t border-[var(--border)] pt-5"
          >
            <span className="text-sm font-medium text-[var(--muted)]">
              Find me on
            </span>

            <a
              href="https://github.com/RavindraThombre"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center
              rounded-xl border border-[var(--border)]
              text-[var(--muted)] transition-all duration-300
              hover:-translate-y-1 hover:border-violet-500
              hover:bg-violet-500/10 hover:text-violet-500"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/ravindra-thombre-3823371ba/"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center
              rounded-xl border border-[var(--border)]
              text-[var(--muted)] transition-all duration-300
              hover:-translate-y-1 hover:border-blue-500
              hover:bg-blue-500/10 hover:text-blue-500"
            >
              <FaLinkedin size={19} />
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT PROFILE CARD */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, x: 35, scale: 0.95 }
          }
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.85,
            delay: shouldReduceMotion ? 0 : 0.2,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full max-w-[510px] min-w-0"
        >
          {/* Glow behind card */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-8 rounded-full
            bg-violet-500/20 blur-[90px]"
            animate={
              shouldReduceMotion
                ? {}
                : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Floating card */}
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -9, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={
              shouldReduceMotion ? {} : { rotateX: 1.5, rotateY: -1.5 }
            }
            className="relative overflow-hidden rounded-3xl
            border border-[var(--border)]
            bg-[var(--surface)]/95 shadow-2xl
            shadow-violet-950/10 backdrop-blur-xl"
          >
            {/* Card header */}
            <div
              className="flex items-center justify-between
            border-b border-[var(--border)] px-5 py-4 sm:px-7"
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>

              <span
                className="rounded-md bg-[var(--surface-secondary)]
              px-3 py-1.5 font-mono text-[11px]
              text-[var(--muted)]"
              >
                Ravindra.profile
              </span>

              <Code2 size={19} className="text-violet-500" />
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              {/* Profile intro */}
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0
                items-center justify-center rounded-2xl
                bg-gradient-to-br from-violet-600 to-blue-500
                text-white shadow-lg shadow-violet-500/20"
                >
                  <Braces size={29} />
                </div>

                <div className="min-w-0 space-y-1">
                  <span
                    className="text-[11px] font-bold
                  uppercase tracking-[0.15em] text-violet-500"
                  >
                    About Me
                  </span>

                  <h2
                    className="text-xl font-bold
                  text-[var(--foreground)]"
                  >
                    Software Engineer
                  </h2>

                  <p className="text-xs text-[var(--muted)] sm:text-sm">
                    Building meaningful digital experiences.
                  </p>
                </div>
              </div>

              {/* Feature cards */}
              <div className="grid grid-cols-2 gap-3">
                <motion.div
                  whileHover={shouldReduceMotion ? {} : { y: -5 }}
                  className="group rounded-2xl border
                  border-[var(--border)] bg-[var(--background)]
                  p-4 transition-colors hover:border-violet-500/50"
                >
                  <Code2
                    size={24}
                    className="mb-4 text-violet-500
                    transition-transform duration-300
                    group-hover:scale-110"
                  />

                  <h3
                    className="text-sm font-bold
                  text-[var(--foreground)]"
                  >
                    Full-Stack
                  </h3>

                  <p
                    className="mt-1 text-xs leading-5
                  text-[var(--muted)]"
                  >
                    End-to-end development
                  </p>
                </motion.div>

                <motion.div
                  whileHover={shouldReduceMotion ? {} : { y: -5 }}
                  className="group rounded-2xl border
                  border-[var(--border)] bg-[var(--background)]
                  p-4 transition-colors hover:border-indigo-500/50"
                >
                  <Layers3
                    size={24}
                    className="mb-4 text-indigo-500
                    transition-transform duration-300
                    group-hover:scale-110"
                  />

                  <h3
                    className="text-sm font-bold
                  text-[var(--foreground)]"
                  >
                    Architecture
                  </h3>

                  <p
                    className="mt-1 text-xs leading-5
                  text-[var(--muted)]"
                  >
                    Scalable applications
                  </p>
                </motion.div>
              </div>

              {/* Development focus */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Terminal size={15} className="text-violet-500" />

                  <span
                    className="text-[11px] font-bold
                  uppercase tracking-[0.15em]
                  text-[var(--muted)]"
                  >
                    Development Focus
                  </span>
                </div>

                <div className="space-y-3">
                  {developmentFocus.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: 12 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : 0.65 + index * 0.1,
                        duration: 0.4,
                      }}
                      className="group flex items-center gap-3"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0
                      items-center justify-center rounded-lg
                      bg-violet-500/10 text-violet-500
                      transition-all duration-300
                      group-hover:bg-violet-500
                      group-hover:text-white"
                      >
                        <CheckCircle2 size={15} />
                      </span>

                      <span
                        className="text-xs font-medium
                      text-[var(--foreground)] transition-colors
                      group-hover:text-violet-500 sm:text-sm"
                      >
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Stack indicators */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Code2, label: "Frontend" },
                  { icon: Database, label: "Backend" },
                  { icon: Globe2, label: "Web Apps" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center justify-center
                    gap-2 rounded-xl bg-[var(--background)]
                    px-2 py-3 text-[10px] font-semibold
                    text-[var(--muted)] sm:text-xs"
                  >
                    <Icon size={15} className="text-violet-500" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Card footer */}
            <div
              className="flex items-center justify-between
            border-t border-[var(--border)]
            bg-[var(--background)]/70 px-5 py-4 sm:px-7"
            >
              <p
                className="font-mono text-[10px]
              text-[var(--muted)] sm:text-xs"
              >
                {"// Turning ideas into products."}
                <span className="ml-1 animate-pulse text-violet-500">_</span>
              </p>

              <Sparkles size={17} className="text-violet-500" />
            </div>
          </motion.div>

          {/* Floating decorative badge */}
          <motion.div
            animate={
              shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [0, 3, 0] }
            }
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-3 top-10 -ml-20 hidden
            items-center gap-2 rounded-xl border
            border-[var(--border)] bg-[var(--surface)]
            px-3 py-2.5 shadow-xl sm:flex lg:-left-8"
          >
            <div
              className="flex h-8 w-8 items-center
            justify-center rounded-lg bg-violet-500/10"
            >
              <Code2 size={17} className="text-violet-500" />
            </div>

            <div>
              <p
                className="text-[10px] font-bold
              text-[var(--foreground)]"
              >
                Clean Code
              </p>
              <p className="text-[9px] text-[var(--muted)]">
                Built with purpose
              </p>
            </div>
          </motion.div>

          {/* Bottom decorative badge */}
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-7 right-2 hidden
            items-center gap-2 rounded-xl border
            border-[var(--border)] bg-[var(--surface)]
            px-3 py-2.5 shadow-xl sm:flex lg:-right-5"
          >
            <span
              className="flex h-8 w-8 items-center
            justify-center rounded-lg bg-emerald-500/10"
            >
              <CheckCircle2 size={18} className="text-emerald-500" />
            </span>

            <div>
              <p
                className="text-[10px] font-bold
              text-[var(--foreground)]"
              >
                Product Focused
              </p>
              <p className="text-[9px] text-[var(--muted)]">
                Ideas into solutions
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-5 left-1/2 hidden
        -translate-x-1/2 flex-col items-center gap-2
        text-[var(--muted)] transition-colors
        hover:text-violet-500 lg:flex"
      >
        <span
          className="text-[9px] font-bold uppercase
        tracking-[0.2em]"
        >
          Scroll to explore
        </span>
        <ArrowDown size={17} />
      </motion.a>
    </section>
  );
}
