"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "./Project";
import { blurUp, stagger, TiltCard, useReveal } from "../MotionKit";
import { BrowserFrame, ProjectMockupView } from "./ProjectMockupView";

/**
 * One project as a showcase row: a 3D "screen" that tilts up from the
 * floor as you scroll to it, next to the project details.
 * Rows alternate sides.
 */
export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.25);
  const Icon = project.icon;
  const reverse = index % 2 === 1;

  // Screen rises from a tilted plane to flat as the row scrolls into view
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
    >
      {/* ---------- Screen ---------- */}
      <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
        <motion.div
          style={
            reduce
              ? undefined
              : {
                  rotateX,
                  scale,
                  y,
                  transformPerspective: 1200,
                  transformOrigin: "50% 100%",
                }
          }
          className="relative"
        >
          {/* Glow under the screen */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-500/25 via-indigo-500/10 to-sky-500/20 opacity-70 blur-2xl"
          />
          <TiltCard
            max={6}
            className="rounded-2xl border border-[var(--border)] shadow-2xl shadow-indigo-950/20 transition-[border-color] duration-300 hover:border-violet-500/40"
          >
            {project.image ? (
              <BrowserFrame
                url={project.liveUrl?.replace(/^https?:\/\//, "") || project.id}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top"
                />
              </BrowserFrame>
            ) : project.mockup ? (
              <ProjectMockupView kind={project.mockup} />
            ) : (
              <BrowserFrame url={project.id}>
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10">
                  <div className="flex flex-col items-center gap-3">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-500">
                      <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--foreground)]">
                      {project.title}
                    </span>
                    <span className="text-xs text-[var(--muted)]">
                      Preview coming soon
                    </span>
                  </div>
                </div>
              </BrowserFrame>
            )}
          </TiltCard>
        </motion.div>
      </div>

      {/* ---------- Details ---------- */}
      <motion.div
        variants={stagger(0.08)}
        {...reveal}
        className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}
      >
        <motion.div variants={blurUp} className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500">
            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-mono text-xs text-[var(--muted)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-500">
            {project.category}
          </span>
        </motion.div>

        <motion.h3
          variants={blurUp}
          className="mt-5 text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl"
        >
          {project.title}
        </motion.h3>

        <motion.p
          variants={blurUp}
          className="mt-3 text-[15px] leading-7 text-[var(--muted)]"
        >
          {project.description}
        </motion.p>

        <motion.ul
          variants={blurUp}
          className="mt-5 grid gap-2.5 sm:grid-cols-2"
        >
          {project.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-sm leading-6 text-[var(--foreground)]"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-500/10 text-violet-500">
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              </span>
              {f}
            </li>
          ))}
        </motion.ul>

        <motion.ul variants={blurUp} className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <li
              key={t}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
            >
              {t}
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={blurUp}
          className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-5"
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold !text-violet-500 hover:!text-indigo-500"
            >
              Live preview
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold !text-[var(--muted)] hover:!text-violet-500"
            >
              <FaGithub size={16} aria-hidden="true" />
              GitHub
            </a>
          )}
          {!project.liveUrl && !project.githubUrl && (
            <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-500"
                aria-hidden="true"
              />
              Personal project · live demo coming soon
            </span>
          )}
        </motion.div>
      </motion.div>
    </article>
  );
}
