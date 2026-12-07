"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Rocket,
  Layers3,
  Workflow,
  CheckCircle2,
  Sparkles,
  Terminal,
  Braces,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    number: "01",
    title: "Full-Stack Development",
    description:
      "Creating responsive user interfaces and robust backend applications with modern technologies.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    icon: Database,
    number: "02",
    title: "Backend & Database",
    description:
      "Building REST APIs, database structures, integrations and reliable application workflows.",
    tags: ["Express", "PostgreSQL", "MySQL"],
  },
  {
    icon: Rocket,
    number: "03",
    title: "Product Development",
    description:
      "Transforming ideas into practical digital products through thoughtful engineering and implementation.",
    tags: ["Architecture", "Automation", "Solutions"],
  },
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Microservices",
];

const focusAreas = [
  "Scalable web applications",
  "REST API development",
  "Business workflow systems",
  "End-to-end product development",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden
      py-20 sm:py-24 lg:py-28"
    >
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20
        -z-10 h-80 w-80 rounded-full bg-violet-500/[0.07]
        blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40
        bottom-0 -z-10 h-80 w-80 rounded-full
        bg-cyan-500/[0.06] blur-[110px]"
      />

      <div className="container-width mx-auto">
        {/* Section heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 max-w-3xl space-y-5 sm:mb-16"
        >
          <motion.div variants={itemVariants}>
            <span
              className="inline-flex items-center gap-2
            rounded-full border border-violet-500/20
            bg-violet-500/10 px-4 py-2 text-xs
            font-bold uppercase tracking-[0.16em]
            text-violet-500"
            >
              <Sparkles size={14} />
              About Me
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl font-extrabold leading-tight
            tracking-tight text-[var(--foreground)]
            sm:text-4xl lg:text-[2.8rem]"
          >
            Building Technology.
            <br className="hidden sm:block" />
            <span className="gradient-text">Creating Impact.</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-sm leading-8
            text-[var(--muted)] sm:text-base"
          >
            I&apos;m Ravindra Thombre, a Full-Stack Software Developer
            passionate about engineering modern applications, solving complex
            business problems and building meaningful digital products.
          </motion.p>
        </motion.div>

        {/* Main content */}
        <div
          className="grid items-start gap-10
        lg:grid-cols-[1fr_0.85fr] lg:gap-14"
        >
          {/* LEFT: Developer introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-8"
          >
            {/* Introduction card */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl
              border border-[var(--border)]
              bg-[var(--surface)] p-6 shadow-sm
              sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16
                h-48 w-48 rounded-full
                bg-violet-500/10 blur-3xl"
              />

              <div className="relative space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center
                  justify-center rounded-xl bg-violet-500/10
                  text-violet-500"
                  >
                    <Terminal size={22} />
                  </div>

                  <div>
                    <p
                      className="text-sm font-bold
                    text-[var(--foreground)]"
                    >
                      My Development Journey
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      Engineering with purpose
                    </p>
                  </div>
                </div>

                <div
                  className="space-y-4 text-sm leading-8
                text-[var(--muted)] sm:text-[15px]"
                >
                  <p>
                    My development journey revolves around building end-to-end
                    software solutions, combining modern frontend technologies
                    with backend engineering and database design.
                  </p>

                  <p>
                    I work with React, Next.js and TypeScript to develop
                    intuitive user experiences, alongside Node.js, Express, Java
                    and Spring Boot for backend services and API development.
                  </p>

                  <p>
                    I also work on configurable systems, complex business
                    workflows, document management platforms and educational
                    applications.
                  </p>

                  <p>
                    Beyond my professional work, I enjoy exploring new product
                    ideas and developing independent projects that solve
                    real-world problems.
                  </p>
                </div>

                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2
                  pt-2 text-sm font-bold text-violet-500
                  transition-colors hover:text-indigo-500"
                >
                  Explore My Projects
                  <ArrowUpRight
                    size={17}
                    className="transition-transform
                    group-hover:-translate-y-1
                    group-hover:translate-x-1"
                  />
                </a>
              </div>
            </motion.div>

            {/* Technology stack */}
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-center gap-3">
                <Braces size={18} className="text-violet-500" />
                <h3
                  className="text-sm font-bold
                text-[var(--foreground)]"
                >
                  Technologies I Work With
                </h3>
                <span className="h-px flex-1 bg-[var(--border)]" />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }
                    }
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : index * 0.06,
                    }}
                    whileHover={
                      shouldReduceMotion ? {} : { y: -3, scale: 1.04 }
                    }
                    className="cursor-default rounded-lg
                    border border-[var(--border)]
                    bg-[var(--surface)] px-3.5 py-2
                    text-xs font-semibold
                    text-[var(--foreground)]
                    shadow-sm transition-colors
                    hover:border-violet-500/50
                    hover:text-violet-500"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Development highlights */}
          <div className="space-y-5">
            {/* Panel heading */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between"
            >
              <div>
                <p
                  className="text-xs font-bold uppercase
                tracking-[0.16em] text-violet-500"
                >
                  What I Do
                </p>
                <h3
                  className="mt-2 text-xl font-bold
                text-[var(--foreground)]"
                >
                  My Expertise
                </h3>
              </div>

              <span
                className="rounded-lg border
              border-[var(--border)] bg-[var(--surface)]
              px-3 py-2 text-xs font-semibold
              text-[var(--muted)]"
              >
                03 Focus Areas
              </span>
            </motion.div>

            {/* Highlight cards */}
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : index * 0.12,
                  }}
                  whileHover={shouldReduceMotion ? {} : { y: -5, x: 3 }}
                  className="group relative overflow-hidden
                  rounded-2xl border border-[var(--border)]
                  bg-[var(--surface)] p-5
                  transition-all duration-300
                  hover:border-violet-500/40
                  hover:shadow-xl hover:shadow-violet-500/[0.06]
                  sm:p-6"
                >
                  {/* Hover accent */}
                  <div
                    className="absolute inset-y-0 left-0
                  w-1 origin-bottom scale-y-0
                  bg-gradient-to-b from-violet-500 to-cyan-500
                  transition-transform duration-300
                  group-hover:scale-y-100"
                  />

                  <div className="flex gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0
                    items-center justify-center rounded-xl
                    bg-violet-500/10 text-violet-500
                    transition-all duration-300
                    group-hover:bg-violet-600
                    group-hover:text-white
                    group-hover:shadow-lg
                    group-hover:shadow-violet-500/20"
                    >
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className="mb-2 flex items-center
                      justify-between gap-2"
                      >
                        <h4
                          className="text-sm font-bold
                        text-[var(--foreground)] sm:text-base"
                        >
                          {item.title}
                        </h4>

                        <span
                          className="font-mono text-[10px]
                        text-[var(--muted)]"
                        >
                          {item.number}
                        </span>
                      </div>

                      <p
                        className="text-xs leading-7
                      text-[var(--muted)] sm:text-sm"
                      >
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md
                            bg-[var(--background)]
                            px-2.5 py-1 text-[10px]
                            font-semibold text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="absolute bottom-5 right-5
                    text-[var(--muted)] opacity-0
                    transition-all duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                    group-hover:text-violet-500
                    group-hover:opacity-100"
                  />
                </motion.div>
              );
            })}

            {/* Development focus panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border
              border-violet-500/20
              bg-gradient-to-br from-violet-500/[0.09]
              via-[var(--surface)] to-cyan-500/[0.06]
              p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center gap-2">
                <Workflow size={18} className="text-violet-500" />
                <h4
                  className="text-sm font-bold
                text-[var(--foreground)]"
                >
                  Development Focus
                </h4>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {focusAreas.map((area) => (
                  <div key={area} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-violet-500"
                    />
                    <span
                      className="text-xs leading-5
                    text-[var(--muted)]"
                    >
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-14 flex flex-col items-start
          justify-between gap-5 rounded-2xl
          border border-[var(--border)]
          bg-[var(--surface)] p-6 sm:flex-row
          sm:items-center sm:p-8"
        >
          <div>
            <h3
              className="text-lg font-bold
            text-[var(--foreground)] sm:text-xl"
            >
              Have an interesting idea?
            </h3>
            <p
              className="mt-2 text-sm leading-6
            text-[var(--muted)]"
            >
              Let&apos;s discuss how technology can bring it to life.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex shrink-0
            items-center gap-2 rounded-xl
            bg-gradient-to-r from-violet-600 to-indigo-600
            px-5 py-3 text-sm font-bold text-white
            shadow-lg shadow-violet-500/20
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-xl
            hover:shadow-violet-500/30"
          >
            Let&apos;s Connect
            <ArrowRight
              size={17}
              className="transition-transform
              group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
