"use client";

import { skillCategories } from "@/app/data/skills";
import { motion } from "framer-motion";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-padding scroll-mt-20
        bg-[var(--surface)]"
    >
      <div className="container-width">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span
            className="text-sm font-semibold uppercase
            tracking-[0.2em] text-violet-500"
          >
            Technical Expertise
          </span>

          <h2
            className="mt-4 text-3xl font-bold
            tracking-tight sm:text-4xl lg:text-5xl"
          >
            Technologies I Use to{" "}
            <span className="gradient-text">Build Products.</span>
          </h2>

          <p className="mt-5 leading-8 text-[var(--muted)]">
            A combination of frontend, backend and engineering technologies to
            develop complete software solutions.
          </p>
        </div>

        {/* Skill categories */}
        <div
          className="grid gap-6 sm:grid-cols-2
          xl:grid-cols-3"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border
                  border-[var(--border)] bg-[var(--background)]
                  p-6 transition-all duration-300
                  hover:-translate-y-1
                  hover:border-violet-500/50
                  hover:shadow-xl hover:shadow-violet-500/5"
              >
                {/* Category icon */}
                <div
                  className="mb-5 flex h-12 w-12
                  items-center justify-center rounded-xl
                  bg-violet-500/10 text-violet-500
                  transition-all group-hover:bg-violet-600
                  group-hover:text-white"
                >
                  <Icon size={23} />
                </div>

                <h3 className="text-lg font-bold">{category.title}</h3>

                <p
                  className="mt-2 text-sm leading-6
                  text-[var(--muted)]"
                >
                  {category.description}
                </p>

                {/* Technology badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border
                        border-[var(--border)]
                        bg-[var(--surface)] px-3 py-2
                        text-xs font-medium
                        text-[var(--foreground)]
                        transition-colors
                        hover:border-violet-500
                        hover:text-violet-500"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
