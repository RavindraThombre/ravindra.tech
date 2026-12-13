"use client";

import { motion } from "framer-motion";
import ProjectCard from "../projects/ProjectCard";
import { blurUp, flipUp, Section, stagger, useReveal } from "../MotionKit";
import { projects } from "../projects/Projects";

export default function ProjectsSection() {
  const reveal = useReveal(0.3);

  return (
    <Section
      id="projects"
      className="bg-[var(--surface)] pb-12 pt-10 sm:pb-16 sm:pt-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-32 -z-20 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[120px]"
      />

      <div className="container-width mx-auto">
        {/* Header */}
        <motion.div
          variants={stagger(0.09)}
          {...reveal}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <motion.p
              variants={blurUp}
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500"
            >
              <span aria-hidden="true" className="h-px w-8 bg-violet-500/60" />
              Projects
            </motion.p>
            <motion.h2
              variants={flipUp}
              style={{ transformOrigin: "50% 100%" }}
              className="mt-5 max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]"
            >
              Things I&apos;ve{" "}
              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                built myself.
              </span>
            </motion.h2>
          </div>
          <motion.p
            variants={blurUp}
            className="max-w-md text-[15px] leading-7 text-[var(--muted)]"
          >
            Personal products I design, build and ship end to end — from the
            first idea to a working product people can use.
          </motion.p>
        </motion.div>

        {/* Showcase rows */}
        <div className="mt-14 space-y-20 lg:mt-16 lg:space-y-28">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
