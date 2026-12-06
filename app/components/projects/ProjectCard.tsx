"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type ProjectCardProps = {
  project: {
    id: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    features: string[];
    image: string;
    liveUrl?: string;
    githubUrl?: string;
    icon: React.ElementType;
  };
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[var(--surface-secondary)]">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-500">
            {project.category}
          </span>
          <Icon className="h-5 w-5 text-violet-500" />
        </div>

        <h3 className="mb-3 text-xl font-bold">{project.title}</h3>

        <p className="mb-5 text-sm leading-7 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mb-6 space-y-2">
          {project.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2 text-sm text-[var(--muted)]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
              {feature}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-[var(--border)] pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-500 hover:text-violet-400"
            >
              Live Preview
              <ArrowUpRight size={16} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-violet-500"
            >
              <FaGithub size={16} />
              Source Code
            </a>
          )}

          {!project.liveUrl && !project.githubUrl && (
            <span className="text-xs text-[var(--muted)]">
              Project details available on request
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
