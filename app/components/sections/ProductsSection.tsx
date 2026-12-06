"use client";

import { products } from "@/app/data/projects";
import { motion } from "framer-motion";
import ProjectCard from "../projects/ProjectCard";

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="section-padding bg-[var(--surface-secondary)]"
    >
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-500">
            Beyond Client Work
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            My Personal Products
          </h2>

          <p className="mt-4 leading-7 text-[var(--muted)]">
            Ideas and products Im developing independently to solve real-world
            problems through technology.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {products.map((product) => (
            <ProjectCard key={product.id} project={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
