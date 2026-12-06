"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive frontend experiences and reliable backend services.",
  },
  {
    icon: Database,
    title: "Backend & Database",
    description:
      "Developing APIs, database structures and scalable application workflows.",
  },
  {
    icon: Rocket,
    title: "Product Development",
    description:
      "Turning ideas into practical digital products from concept to implementation.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding scroll-mt-20">
      <div className="container-width">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <span
            className="text-sm font-semibold uppercase
            tracking-[0.2em] text-violet-500"
          >
            About Me
          </span>

          <h2
            className="mt-4 text-3xl font-bold
            tracking-tight sm:text-4xl lg:text-5xl"
          >
            Engineering Ideas Into{" "}
            <span className="gradient-text">Digital Solutions.</span>
          </h2>

          <p className="mt-5 leading-8 text-[var(--muted)]">
            I am a software developer passionate about building modern
            applications, solving complex problems and creating meaningful
            digital experiences.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* About content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div
              className="space-y-4 text-[var(--muted)]
              leading-8"
            >
              <p>
                My development journey focuses on creating end-to-end software
                solutions using modern JavaScript technologies and backend
                engineering practices.
              </p>

              <p>
                I work with React, Next.js and TypeScript to build intuitive
                user interfaces, while using Node.js, Express and PostgreSQL to
                develop APIs and data-driven applications.
              </p>

              <p>
                I also enjoy working on complex business workflows, configurable
                systems, document management platforms and educational products.
              </p>

              <p>
                Beyond development, I enjoy exploring product ideas and building
                independent projects that solve real-world problems.
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2
                font-semibold text-violet-500
                transition-all hover:gap-3"
            >
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group rounded-2xl border
                    border-[var(--border)] bg-[var(--surface)]
                    p-5 transition-all duration-300
                    hover:-translate-y-1
                    hover:border-violet-500/50
                    hover:shadow-lg hover:shadow-violet-500/5"
                >
                  <div
                    className="mb-4 flex h-11 w-11
                    items-center justify-center rounded-xl
                    bg-violet-500/10 text-violet-500
                    transition-colors group-hover:bg-violet-500
                    group-hover:text-white"
                  >
                    <Icon size={22} />
                  </div>

                  <h3 className="text-base font-semibold">{item.title}</h3>

                  <p
                    className="mt-2 text-sm leading-7
                    text-[var(--muted)]"
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
