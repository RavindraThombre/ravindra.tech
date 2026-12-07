"use client";

import { skillCategories } from "@/app/data/skills";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="skills"
      className="section-padding relative isolate scroll-mt-20 overflow-hidden bg-[var(--surface)]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]"
      />

      <div className="container-width">
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-500">
            <Sparkles size={14} />
            Technical Expertise
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Technologies I Use to{" "}
            <span className="gradient-text">Build Products.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            A practical combination of frontend, backend, databases, and
            engineering tools to build modern, scalable, and reliable software
            solutions.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-colors duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5 sm:p-7"
              >
                {/* Hover gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.07] via-transparent to-blue-500/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex flex-1 flex-col">
                  {/* Icon and decorative arrow */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10 text-violet-500 transition-all duration-300 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[var(--muted)] opacity-50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-500 group-hover:opacity-100"
                    />
                  </div>

                  {/* Category details */}
                  <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)]">
                    {category.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-[var(--muted)]">
                    {category.description}
                  </p>

                  {/* Divider */}
                  <div className="my-5 h-px w-full bg-[var(--border)]" />

                  {/* Technology badges */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--foreground)] transition-all duration-200 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-500"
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
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-[var(--muted)]"
        >
          <Sparkles size={15} className="text-violet-500" />
          <span>
            Always learning, exploring, and improving with new technologies.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
