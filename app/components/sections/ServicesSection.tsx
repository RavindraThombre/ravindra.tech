"use client";

import { services } from "@/app/data/services";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding scroll-mt-20">
      <div className="container-width">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span
            className="text-sm font-semibold uppercase
            tracking-[0.2em] text-violet-500"
          >
            What I Offer
          </span>

          <h2
            className="mt-4 text-3xl font-bold
            tracking-tight sm:text-4xl lg:text-5xl"
          >
            Solutions I Can{" "}
            <span className="gradient-text">Build For You.</span>
          </h2>

          <p
            className="mt-5 text-base leading-8
            text-[var(--muted)]"
          >
            From frontend experiences to complete backend systems, I help
            transform business requirements and product ideas into functional
            digital solutions.
          </p>
        </div>

        {/* Service cards */}
        <div
          className="grid gap-6 sm:grid-cols-2
          xl:grid-cols-3"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
                className="group flex flex-col rounded-2xl
                  border border-[var(--border)]
                  bg-[var(--surface)] p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-violet-500/50
                  hover:shadow-xl
                  hover:shadow-violet-500/5"
              >
                {/* Icon */}
                <div
                  className="mb-6 flex h-12 w-12
                  items-center justify-center rounded-xl
                  bg-violet-500/10 text-violet-500
                  transition-all duration-300
                  group-hover:bg-violet-600
                  group-hover:text-white"
                >
                  <Icon size={24} />
                </div>

                {/* Title and description */}
                <h3 className="text-lg font-bold">{service.title}</h3>

                <p
                  className="mt-3 min-h-[72px]
                  text-sm leading-7 text-[var(--muted)]"
                >
                  {service.description}
                </p>

                {/* Features */}
                <div className="mt-5 space-y-3">
                  <h4
                    className="text-xs font-semibold
                    uppercase tracking-wider
                    text-[var(--muted)]"
                  >
                    What I deliver
                  </h4>

                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0
                          text-violet-500"
                      />

                      <span
                        className="text-sm
                        text-[var(--foreground)]"
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="mt-auto pt-7">
                  <div className="mb-3 h-px bg-[var(--border)]" />

                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border
                          border-[var(--border)]
                          bg-[var(--background)] px-2.5
                          py-1.5 text-[11px] font-medium
                          text-[var(--muted)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-16 overflow-hidden rounded-2xl
          border border-violet-500/20
          bg-violet-500/[0.06] p-8 text-center sm:p-12"
        >
          <h3 className="text-2xl font-bold sm:text-3xl">
            Have a Product Idea?
          </h3>

          <p
            className="mx-auto mt-4 max-w-xl
            text-sm leading-7 text-[var(--muted)]"
          >
            Lets discuss your requirements and explore how we can turn your idea
            into a working digital product.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2
              rounded-full bg-violet-600 px-7 py-3.5
              text-sm font-semibold text-white
              transition-all hover:-translate-y-1
              hover:bg-violet-700"
          >
            Discuss Your Project
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
