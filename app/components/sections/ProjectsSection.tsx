"use client";

import { projects } from "@/app/data/projects";
import { motion } from "framer-motion";
import ProjectCard from "../projects/ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-500">
            My Work
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Projects Ive Worked On
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            A selection of professional projects where Ive contributed to
            building software solutions and digital experiences.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
