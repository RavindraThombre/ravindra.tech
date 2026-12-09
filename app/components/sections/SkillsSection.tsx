"use client";

import { skillCategories } from "@/app/data/skills";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="skills"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--surface)] pb-12 pt-8 sm:pb-16 lg:pb-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-72 w-72 rounded-full bg-blue-500/[0.07] blur-[100px]"
      />

      <div className="container-width">
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-violet-500">
            <Sparkles size={13} />
            Technical Expertise
          </div>

          <h2 className="text-[1.65rem] font-bold leading-tight tracking-[-0.035em] sm:text-3xl lg:text-[2.15rem]">
            Technologies I Use to{" "}
            <span className="gradient-text">Build Products.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-6 text-[var(--muted)] sm:text-sm">
            The tools and technologies I use to create modern frontend
            experiences, scalable backend systems, and complete software
            solutions.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 transition-all duration-300 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/[0.06]"
              >
                {/* Card glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-violet-500/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative">
                  {/* Card header */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-500/15 bg-violet-500/10 text-violet-500 transition-all duration-300 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-[var(--muted)] opacity-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500 group-hover:opacity-100"
                    />
                  </div>

                  {/* Category information */}
                  <h3 className="text-[15px] font-semibold tracking-tight text-[var(--foreground)]">
                    {category.title}
                  </h3>

                  <p className="mt-1.5 min-h-[42px] text-[12px] leading-[1.7] text-[var(--muted)]">
                    {category.description}
                  </p>

                  {/* Divider */}
                  <div className="my-4 h-px bg-[var(--border)]" />

                  {/* Skill badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--foreground)] transition-all duration-200 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-500"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
          className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[var(--muted)]"
        >
          <Sparkles size={13} className="shrink-0 text-violet-500" />
          <span>Continuously learning and exploring better ways to build.</span>
        </motion.div>
      </div>
    </section>
  );
}
