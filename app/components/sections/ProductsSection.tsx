"use client";

import { products } from "@/app/data/projects";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";
import ProjectCard from "../projects/ProjectCard";

export default function ProductsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="products"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--surface)] section-padding"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-violet-500/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-[110px]"
      />

      <div className="container-width">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-violet-500">
            <Sparkles size={13} />
            Beyond Client Work
          </div>

          <h2 className="text-[1.7rem] font-bold leading-tight tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl lg:text-[2.2rem]">
            Products Built With <span className="gradient-text">Purpose.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-7 text-[var(--muted)] sm:text-sm">
            Exploring ideas, solving real-world problems, and building digital
            products independently — from concept to implementation.
          </p>
        </motion.div>

        {/* Product introduction */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500">
              <Layers3 size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[var(--foreground)]">
                Independent Products
              </h3>
              <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                Ideas turned into working software
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[11px] font-medium text-[var(--muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            Built independently
          </div>
        </motion.div>

        {/* Product cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 24,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.1,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="group relative h-full rounded-2xl p-px transition-shadow duration-500 hover:shadow-2xl hover:shadow-violet-500/10"
            >
              {/* Animated gradient border */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 via-[var(--border)] to-blue-500/10 transition-all duration-500 group-hover:from-violet-500/60 group-hover:via-blue-500/30 group-hover:to-violet-500/60"
              />

              {/* Card content */}
              <div className="relative h-full overflow-hidden rounded-[15px] bg-[var(--background)]">
                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/[0.06] opacity-0 blur-[80px] transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="relative p-1">
                  <ProjectCard project={product} />
                </div>
              </div>

              {/* Corner decoration */}
              <div className="pointer-events-none absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/20 bg-[var(--background)]/90 text-violet-500 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mt-12 rounded-2xl border border-violet-500/15 bg-violet-500/[0.05] px-6 py-7 text-center sm:px-10"
        >
          <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
            <Code2 size={18} />
          </div>

          <h3 className="text-base font-bold tracking-tight text-[var(--foreground)] sm:text-lg">
            Building Beyond Ideas.
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-[12px] leading-6 text-[var(--muted)] sm:text-sm">
            Every product is an opportunity to experiment, learn, innovate, and
            create something useful.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
