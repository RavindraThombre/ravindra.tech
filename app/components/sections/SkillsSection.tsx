"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { skillCategories } from "@/app/data/skills";
import {
  blurUp,
  Depth,
  ease,
  flipUp,
  Section,
  stagger,
  TiltCard,
  useReveal,
} from "../MotionKit";

/* ------------------------------------------------------------------ */
/*  Card entrance: cards swing in from the sides in 3D                 */
/* ------------------------------------------------------------------ */

const swingIn: Variants = {
  hidden: (i: number) => ({
    opacity: 0,
    y: 50,
    rotateX: -18,
    rotateY: [-28, 0, 28][i % 3],
    transformPerspective: 1100,
  }),
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    transformPerspective: 1100,
    transition: { duration: 0.85, ease, delay: (i % 3) * 0.1 },
  }),
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 22 },
  },
};

/* ------------------------------------------------------------------ */

export default function SkillsSection() {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.25);
  const [active, setActive] = useState<string | null>(null);

  // Flatten every skill once, remembering which categories it belongs to
  const sphereItems = useMemo(() => {
    const map = new Map<string, string[]>();
    skillCategories.forEach((c) =>
      c.skills.forEach((s) =>
        map.set(s, [...(map.get(s) ?? []), String(c.id)]),
      ),
    );
    return Array.from(map, ([label, cats]) => ({ label, cats }));
  }, []);

  return (
    <Section
      id="skills"
      className="bg-[var(--surface)] pb-12 pt-10 sm:pb-16 sm:pt-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-20 h-96 w-96 rounded-full bg-sky-500/[0.06] blur-[120px]"
      />

      <div className="container-width mx-auto">
        {/* ---------------- Header: text + 3D skill sphere ---------------- */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-16">
          <motion.div variants={stagger(0.09)} {...reveal} className="min-w-0">
            <motion.p
              variants={blurUp}
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500"
            >
              <span aria-hidden="true" className="h-px w-8 bg-violet-500/60" />
              Skills
            </motion.p>

            <motion.h2
              variants={flipUp}
              style={{ transformOrigin: "50% 100%" }}
              className="mt-5 max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]"
            >
              The toolkit I use to{" "}
              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                ship products.
              </span>
            </motion.h2>

            <motion.p
              variants={blurUp}
              className="mt-6 max-w-lg text-[15px] leading-7 text-[var(--muted)]"
            >
              From interfaces to APIs to databases — the technologies I work
              with day to day. Hover a category to see where it sits in the
              stack.
            </motion.p>

            <motion.dl variants={blurUp} className="mt-7 flex gap-10">
              <Stat value={skillCategories.length} label="Categories" />
              <Stat value={sphereItems.length} label="Technologies" />
            </motion.dl>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[440px]"
          >
            <SkillSphere items={sphereItems} active={active} />
          </motion.div>
        </div>

        {/* ---------------- Category cards ---------------- */}
        <div className="mt-10 grid gap-5 [perspective:1400px] sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = category.icon;
            const id = String(category.id);
            const dimmed = active !== null && active !== id;

            return (
              <motion.div
                key={id}
                custom={i}
                variants={swingIn}
                initial={reveal.initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                className={`transition-opacity duration-300 ${dimmed ? "lg:opacity-60" : ""}`}
              >
                <TiltCard
                  max={8}
                  className="h-full rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-[border-color,box-shadow] duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/[0.1]"
                >
                  <article className="group flex h-full flex-col p-6">
                    <div className="flex items-start justify-between">
                      <Depth z={40}>
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-500 shadow-lg shadow-violet-500/0 transition-all duration-500 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-violet-500/30">
                          <Icon
                            size={20}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </span>
                      </Depth>
                      <Depth z={10}>
                        <span className="font-mono text-xs text-[var(--muted)] opacity-60">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Depth>
                    </div>

                    <Depth z={28} className="mt-5">
                      <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-[var(--muted)]">
                        {category.description}
                      </p>
                    </Depth>

                    <div
                      aria-hidden="true"
                      className="my-5 h-px bg-gradient-to-r from-[var(--border)] via-[var(--border)] to-transparent"
                    />

                    <Depth z={20} className="mt-auto">
                      <motion.ul
                        variants={stagger(0.04, 0.35)}
                        initial={reveal.initial}
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-wrap gap-1.5"
                      >
                        {category.skills.map((skill) => (
                          <motion.li
                            key={skill}
                            variants={chip}
                            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)] transition-colors duration-200 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-500"
                          >
                            {skill}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </Depth>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          variants={blurUp}
          {...reveal}
          className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[var(--muted)]"
        >
          <Sparkles
            size={13}
            aria-hidden="true"
            className="shrink-0 text-violet-500"
          />
          Always learning — exploring better ways to build.
        </motion.p>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Stat                                                              */
/* ------------------------------------------------------------------ */

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
        {label}
      </dt>
      <dd className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
        {value}
      </dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3D rotating skill sphere                                          */
/*  Skills sit on a sphere that slowly spins; the mouse steers it.    */
/*  Hovering a category card highlights its skills.                   */
/* ------------------------------------------------------------------ */

function SkillSphere({
  items,
  active,
}: {
  items: { label: string; cats: string[] }[];
  active: string | null;
}) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const inView = useInView(wrapRef, { margin: "100px" });

  const radius = useRef(160);
  const rot = useRef({ x: 0.35, y: 0 });
  const vel = useRef({ x: 0.0012, y: 0.0035 });
  const target = useRef({ x: 0.0012, y: 0.0035 });
  const activeRef = useRef<string | null>(null);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Even spread on a sphere (Fibonacci lattice)
  const points = useMemo(() => {
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return items.map((_, i) => {
      const y = 1 - (i / Math.max(n - 1, 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });
  }, [items]);

  // Radius follows container size
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      radius.current = e.contentRect.width * 0.38;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame(() => {
    if (!inView) return;

    if (!reduce) {
      vel.current.x += (target.current.x - vel.current.x) * 0.05;
      vel.current.y += (target.current.y - vel.current.y) * 0.05;
      rot.current.x += vel.current.x;
      rot.current.y += vel.current.y;
    }

    const { x: ax, y: ay } = rot.current;
    const cx = Math.cos(ax),
      sx = Math.sin(ax);
    const cy = Math.cos(ay),
      sy = Math.sin(ay);
    const R = radius.current;
    const act = activeRef.current;

    points.forEach((p, i) => {
      const el = nodes.current[i];
      if (!el) return;
      // rotate around Y, then X
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;

      const depth = (z2 + 1) / 2; // 0 back → 1 front
      const scale = 0.62 + depth * 0.5;
      const match = act === null || items[i].cats.includes(act);
      const opacity = (0.18 + depth * 0.82) * (match ? 1 : 0.15);

      el.style.transform = `translate3d(${x1 * R}px, ${y2 * R}px, 0) translate(-50%, -50%) scale(${scale})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(depth * 100));
      el.style.filter =
        depth < 0.35 ? `blur(${((0.35 - depth) * 4).toFixed(2)}px)` : "none";
    });
  });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    target.current = { x: -py * 0.025, y: px * 0.03 };
  }
  function onLeave() {
    target.current = { x: 0.0012, y: 0.0035 };
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative aspect-square w-full select-none"
      role="img"
      aria-label={`Technologies: ${items.map((i) => i.label).join(", ")}`}
    >
      {/* Core glow + orbit rings */}
      <div
        aria-hidden="true"
        className="absolute inset-[22%] rounded-full bg-gradient-to-br from-violet-500/25 via-indigo-500/15 to-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-[var(--border)] opacity-60"
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-dashed border-violet-500/25"
        style={{ rotateX: 70 }}
        animate={reduce ? undefined : { rotateZ: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div aria-hidden="true" className="absolute left-1/2 top-1/2">
        {items.map((it, i) => {
          const hot = active !== null && it.cats.includes(active);
          return (
            <span
              key={it.label}
              ref={(el) => {
                nodes.current[i] = el;
              }}
              className={`absolute left-0 top-0 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs font-medium shadow-sm backdrop-blur-sm transition-colors duration-300 will-change-transform ${
                hot
                  ? "border-violet-500 bg-violet-600 text-white shadow-violet-500/40"
                  : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
              }`}
            >
              {it.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
