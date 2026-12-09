"use client";

import { services } from "@/app/data/services";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";

export default function ServicesSection() {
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
      id="services"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--background)] pb-12 pt-8 sm:pb-16 lg:pb-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-violet-500/[0.07] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-80 w-80 rounded-full bg-blue-500/[0.07] blur-[100px]"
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
            What I Offer
          </div>

          <h2 className="text-[1.65rem] font-bold leading-tight tracking-[-0.035em] sm:text-3xl lg:text-[2.15rem]">
            Solutions I Can{" "}
            <span className="gradient-text">Build For You.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-6 text-[var(--muted)] sm:text-sm">
            I help businesses and individuals transform ideas into modern
            digital products through thoughtful design and reliable engineering.
          </p>
        </motion.div>

        {/* Services grid */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : (index % 3) * 0.07,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 sm:p-6"
              >
                {/* Hover background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.06] via-transparent to-blue-500/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Top accent */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500 group-hover:w-full" />

                <div className="relative flex h-full flex-col">
                  {/* Icon + Title + Arrow */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500 transition-all duration-300 group-hover:scale-105 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-violet-500/20">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <h3 className="min-w-0 flex-1 text-[14px] font-bold leading-5 tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-violet-500 sm:text-[15px]">
                      {service.title}
                    </h3>

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-violet-500/10 group-hover:text-violet-500">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 min-h-[42px] text-[12px] leading-[1.8] text-[var(--muted)]">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="mt-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                        What I deliver
                      </h4>
                    </div>

                    <div className="space-y-2.5">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-500 transition-colors duration-300 group-hover:bg-violet-500/15">
                            <Check size={10} strokeWidth={2.5} />
                          </div>

                          <span className="text-[12px] leading-5 text-[var(--foreground)]">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mt-auto pt-6">
                    <div className="mb-3 h-px bg-[var(--border)] transition-colors duration-300 group-hover:bg-violet-500/20" />

                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-500"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Project CTA */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="relative mt-12 overflow-hidden rounded-2xl border border-violet-500/20 bg-violet-500/[0.06] px-6 py-9 text-center sm:px-10 sm:py-11"
        >
          {/* CTA decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[70px]"
          />

          <div className="group relative overflow-hidden rounded-2xl border border-violet-500/20 bg-[var(--background)] px-6 py-10 text-center transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/10 sm:px-10 sm:py-12">
            {/* Background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-[90px] transition-all duration-700 group-hover:scale-150 group-hover:bg-violet-500/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px] transition-all duration-700 group-hover:scale-150"
            />

            {/* Decorative top accent */}
            <div className="absolute left-1/2 top-0 h-[2px] w-20 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500 group-hover:w-40" />

            <div className="relative">
              {/* Animated icon */}
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500 shadow-lg shadow-violet-500/5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-violet-500/25">
                <Sparkles size={21} />
              </div>

              {/* Heading */}
              <h3 className="text-xl font-bold tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-violet-500 sm:text-2xl">
                Have a Project in Mind?
              </h3>

              {/* Description */}
              <p className="mx-auto mt-3 max-w-lg text-[13px] leading-6 text-[var(--muted)] sm:text-sm">
                Let&apos;s discuss your requirements and turn your idea into a
                practical digital solution.
              </p>

              {/* CTA button */}
              <a
                href="#contact"
                className="group/button mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
              >
                Discuss Your Project
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover/button:translate-x-1"
                />
              </a>

              <p className="mt-4 text-[11px] text-[var(--muted)]">
                Let&apos;s build something meaningful together.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
