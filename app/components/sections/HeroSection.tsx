"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Layers3, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Microservices",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen
        items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40
          left-1/3 -z-10 h-[500px] w-[500px]
          rounded-full bg-violet-500/15 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40
          right-0 -z-10 h-[400px] w-[400px]
          rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div
        className="container-width grid items-center
        gap-16 lg:grid-cols-2"
      >
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-7"
        >
          {/* Intro badge */}
          <div
            className="inline-flex items-center gap-2
            rounded-full border border-[var(--border)]
            bg-[var(--surface)] px-4 py-2"
          >
            <Sparkles size={15} className="text-violet-500" />

            <span
              className="text-xs font-semibold
              tracking-wide text-[var(--muted)]"
            >
              FULL-STACK DEVELOPER & PRODUCT BUILDER
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <p className="text-lg font-medium text-[var(--muted)]">
              Hello, Im Ravindra.
            </p>

            <h1
              className="max-w-3xl text-5xl font-bold
              leading-[1.12] tracking-tight sm:text-6xl
              xl:text-7xl"
            >
              Building Digital Products That{" "}
              <span className="gradient-text">Make an Impact.</span>
            </h1>

            <p
              className="max-w-xl text-base leading-8
              text-[var(--muted)] sm:text-lg"
            >
              I design and develop scalable web applications, intelligent
              workflows and modern digital products. From frontend experiences
              to backend architecture, I turn ideas into real-world software.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2
                rounded-full bg-violet-600 px-7 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-violet-600/20
                transition-all hover:-translate-y-1
                hover:bg-violet-700"
            >
              Explore My Work
              <ArrowRight size={17} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2
                rounded-full border border-[var(--border)]
                px-7 py-3.5 text-sm font-semibold
                transition-all hover:border-violet-500
                hover:text-violet-500"
            >
              Lets Connect
              <ArrowDown size={16} />
            </a>
          </div>

          {/* Technologies */}
          <div className="space-y-3 pt-3">
            <p
              className="text-xs font-semibold uppercase
              tracking-[0.2em] text-[var(--muted)]"
            >
              Technologies I Work With
            </p>

            <div className="flex max-w-xl flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border
                    border-[var(--border)] bg-[var(--surface)]
                    px-3.5 py-2 text-xs font-medium
                    text-[var(--foreground)] transition-all
                    hover:border-violet-500 hover:text-violet-500"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* Social links - add your real URLs later */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-sm text-[var(--muted)]">Connect with me</span>

            <span className="text-[var(--border)]">|</span>

            <a
              href="#contact"
              aria-label="GitHub profile link to be configured"
              className="text-[var(--muted)] transition-colors
                hover:text-violet-500"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="#contact"
              aria-label="LinkedIn profile link to be configured"
              className="text-[var(--muted)] transition-colors
                hover:text-violet-500"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div
            className="absolute inset-8 rounded-full
            bg-violet-600/20 blur-[90px]"
          />

          <div
            className="relative overflow-hidden rounded-2xl
            border border-[var(--border)] bg-[var(--surface)]
            shadow-2xl shadow-violet-950/10"
          >
            {/* Window header */}
            <div
              className="flex items-center justify-between
              border-b border-[var(--border)] px-5 py-4"
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <span className="text-xs text-[var(--muted)]">
                developer.profile
              </span>

              <Code2 size={17} className="text-violet-500" />
            </div>

            {/* Profile content */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-2">
                <span
                  className="text-xs font-medium
                  text-violet-500"
                >
                  {/* // ABOUT ME */}
                </span>

                <h2 className="text-2xl font-bold">Software Engineer</h2>

                <p
                  className="text-sm leading-7
                  text-[var(--muted)]"
                >
                  Focused on building meaningful products, scalable
                  architectures and seamless user experiences.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-xl border
                  border-[var(--border)] p-4"
                >
                  <Code2 className="mb-3 text-violet-500" size={23} />
                  <h3 className="text-sm font-semibold">Full-Stack</h3>
                  <p
                    className="mt-1 text-xs
                    text-[var(--muted)]"
                  >
                    End-to-end development
                  </p>
                </div>

                <div
                  className="rounded-xl border
                  border-[var(--border)] p-4"
                >
                  <Layers3 className="mb-3 text-indigo-500" size={23} />
                  <h3 className="text-sm font-semibold">Architecture</h3>
                  <p
                    className="mt-1 text-xs
                    text-[var(--muted)]"
                  >
                    Scalable applications
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <span
                  className="text-xs font-semibold
                  text-[var(--muted)]"
                >
                  DEVELOPMENT FOCUS
                </span>

                {[
                  "Modern web applications",
                  "Backend & API development",
                  "Business workflow automation",
                  "Digital product development",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <span
                      className="flex h-6 w-6
                      items-center justify-center rounded-md
                      bg-violet-500/10 text-xs
                      font-semibold text-violet-500"
                    >
                      0{index + 1}
                    </span>

                    <span className="text-[var(--foreground)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="border-t border-[var(--border)]
              bg-[var(--surface-secondary)] px-6 py-4"
            >
              <p
                className="font-mono text-xs
                text-[var(--muted)]"
              >
                {"// Turning ideas into products."}
                <span className="ml-1 animate-pulse text-violet-500">_</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
