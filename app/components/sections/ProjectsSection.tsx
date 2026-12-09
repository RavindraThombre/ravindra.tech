"use client";

import { projects } from "@/app/data/projects";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Sparkles } from "lucide-react";
import ProjectCard from "../projects/ProjectCard";

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--surface)] pb-12 pt-8 sm:pb-16 lg:pb-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-violet-500/[0.07] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-80 w-80 rounded-full bg-blue-500/[0.07] blur-[100px]"
      />

      <div className="container-width">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-violet-500">
            <FolderGit2 size={13} />
            My Work
          </div>

          <h2 className="text-[0.7rem] font-bold leading-tight tracking-[-0.035em] text-[var(--foreground)] sm:text-3xl lg:text-[2.15rem]">
            Projects I&apos;ve <span className="gradient-text">Worked On.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-6 text-[var(--muted)] sm:text-sm">
            A collection of professional work, web applications, and digital
            products built to solve real-world problems.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.07,
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-[var(--muted)]"
        >
          <Sparkles size={14} className="text-violet-500" />
          <span>
            Turning ideas into practical and meaningful digital experiences.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
