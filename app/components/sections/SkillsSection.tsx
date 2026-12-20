"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  type Variants,
} from "framer-motion";
import { Rotate3d, Sparkles } from "lucide-react";
import { skillCategories } from "@/app/data/skills";
import {
  Backdrop,
  blurUp,
  Depth,
  Dolly,
  ease,
  flipUp,
  RimLight,
  Section,
  stagger,
  TiltCard,
  useReducedMotion,
  useReveal,
  type BackdropLayer,
} from "../MotionKit";

/** Out-of-focus depth around the content. Higher depth = closer to the lens. */
const backdrop: BackdropLayer[] = [
  { kind: "beam", depth: 0.25, className: "left-[44%] top-[-8%] h-[60%] w-24" },
  { kind: "pane", depth: 0.5, className: "right-[-8%] top-[3%] h-64 w-80" },
  { kind: "pane", depth: 1.3, className: "bottom-[-5%] right-[-8%] h-72 w-96" },
];

/** Cards turn in from the side they sit on. */
const turns = [-18, 0, 18];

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
      <Backdrop layers={backdrop} />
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
              <div
                key={id}
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                className={`transition-opacity duration-300 ${dimmed ? "lg:opacity-60" : ""}`}
              >
                <Dolly turn={turns[i % 3]} className="h-full">
                  <TiltCard
                    max={8}
                    className="h-full rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-[border-color,box-shadow] duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/[0.1]"
                  >
                    <RimLight />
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
                </Dolly>
              </div>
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
/*  3D skill sphere                                                   */
/*  Grab it and throw it: it keeps spinning and slowly settles.       */
/*  Without dragging, the cursor steers it. Hovering a category card  */
/*  highlights its skills.                                            */
/* ------------------------------------------------------------------ */

const SPHERE = {
  idle: { x: 0.05, y: 0.16 }, // radians per second
  steer: { x: 0.7, y: 0.9 }, // how strongly the cursor steers it
  settle: 1.3, // how fast a throw fades into the idle spin (lower = longer)
  maxThrow: 7,
  lens: 2.6, // camera distance in radii (lower = stronger perspective)
};

const clamp = (v: number, limit: number) =>
  Math.max(-limit, Math.min(limit, v));

function SkillSphere({
  items,
  active,
}: {
  items: { label: string; cats: string[] }[];
  active: string | null;
}) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const inView = useInView(wrapRef, { margin: "100px" });

  const width = useRef(0);
  const rot = useRef({ x: 0.35, y: 0 });
  const vel = useRef({ ...SPHERE.idle });
  const target = useRef({ ...SPHERE.idle });
  const grab = useRef({ id: -1, x: 0, y: 0, time: 0 });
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

  // Each skill is wired to its three nearest neighbours
  const links = useMemo(() => {
    const pairs = new Set<string>();
    points.forEach((a, i) => {
      points
        .map((b, j) => ({
          j,
          d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2,
        }))
        .filter(({ j }) => j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 3)
        .forEach(({ j }) => pairs.add(i < j ? `${i}-${j}` : `${j}-${i}`));
    });
    return Array.from(pairs, (pair) => pair.split("-").map(Number));
  }, [points]);

  // Size follows the container
  useEffect(() => {
    const el = wrapRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const ro = new ResizeObserver(([e]) => {
      const size = e.contentRect.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width.current = size;
      canvas.width = canvas.height = Math.round(size * dpr);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, ms) => {
    const size = width.current;
    if (!inView || !size) return;
    const dt = Math.min(ms, 50) / 1000; // same speed on 60 and 120 Hz screens

    const held = grab.current.id !== -1;
    if (!held) {
      const goal = reduce ? { x: 0, y: 0 } : target.current;
      const ease = 1 - Math.exp(-(reduce ? 12 : SPHERE.settle) * dt);
      vel.current.x += (goal.x - vel.current.x) * ease;
      vel.current.y += (goal.y - vel.current.y) * ease;
      rot.current.x += vel.current.x * dt;
      rot.current.y += vel.current.y * dt;
    }

    const cx = Math.cos(rot.current.x);
    const sx = Math.sin(rot.current.x);
    const cy = Math.cos(rot.current.y);
    const sy = Math.sin(rot.current.y);
    const R = size * 0.33;
    const act = activeRef.current;

    const placed = points.map((p, i) => {
      // rotate around Y, then X, then project through the lens
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      const zoom = SPHERE.lens / (SPHERE.lens - z2);
      const depth = (z2 + 1) / 2; // 0 back, 1 front
      const match = act === null || items[i].cats.includes(act);
      return { x: x1 * R * zoom, y: y2 * R * zoom, zoom, depth, match };
    });

    placed.forEach(({ x, y, zoom, depth, match }, i) => {
      const el = nodes.current[i];
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.3 + zoom * 0.55})`;
      el.style.opacity = ((0.14 + depth * 0.86) * (match ? 1 : 0.15)).toFixed(
        3,
      );
      el.style.zIndex = String(Math.round(depth * 100));
      el.style.filter =
        depth < 0.4 ? `blur(${((0.4 - depth) * 5).toFixed(2)}px)` : "none";
    });

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scale = canvas.width / size;
    ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    ctx.clearRect(-size / 2, -size / 2, size, size);
    for (const [i, j] of links) {
      const a = placed[i];
      const b = placed[j];
      const near = (a.depth + b.depth) / 2;
      const lit = act !== null && a.match && b.match;
      const faded = act !== null && !lit;
      ctx.strokeStyle = `rgba(139, 92, 246, ${((0.05 + near * near * 0.38) * (faded ? 0.25 : lit ? 1.8 : 1)).toFixed(3)})`;
      ctx.lineWidth = 0.5 + near * 0.9;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  });

  function onDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      time: e.timeStamp,
    };
    vel.current = { x: 0, y: 0 };
  }

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const g = grab.current;
    if (g.id === e.pointerId) {
      // one sphere radius of movement turns it by about one radian
      const perPixel = 1 / (width.current * 0.33 || 1);
      const dx = (e.clientX - g.x) * perPixel;
      const dy = (e.clientY - g.y) * perPixel;
      rot.current.y += dx;
      rot.current.x -= dy;
      const dt = Math.max((e.timeStamp - g.time) / 1000, 0.008);
      vel.current.y = clamp(
        vel.current.y * 0.6 + (dx / dt) * 0.4,
        SPHERE.maxThrow,
      );
      vel.current.x = clamp(
        vel.current.x * 0.6 - (dy / dt) * 0.4,
        SPHERE.maxThrow,
      );
      grab.current = {
        id: g.id,
        x: e.clientX,
        y: e.clientY,
        time: e.timeStamp,
      };
      return;
    }
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current = {
      x: -((e.clientY - r.top) / r.height - 0.5) * SPHERE.steer.x,
      y: ((e.clientX - r.left) / r.width - 0.5) * SPHERE.steer.y,
    };
  }

  function onUp(e: PointerEvent<HTMLDivElement>) {
    if (grab.current.id !== e.pointerId) return;
    // held still before letting go: no throw
    if (e.timeStamp - grab.current.time > 90) vel.current = { x: 0, y: 0 };
    grab.current.id = -1;
  }

  return (
    <div>
      <div
        ref={wrapRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => {
          target.current = { ...SPHERE.idle };
        }}
        className="relative aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        role="img"
        aria-label={`Technologies: ${items.map((i) => i.label).join(", ")}`}
      >
        {/* Core glow, lit from one side so it reads as a volume */}
        <div
          aria-hidden="true"
          className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle_at_68%_28%,rgb(167_139_250/0.5),rgb(99_102_241/0.18)_45%,transparent_70%)] blur-2xl"
        />
        {/* Rim light along the edge of the sphere */}
        <div
          aria-hidden="true"
          className="absolute inset-[11%] rounded-full shadow-[inset_-10px_12px_34px_-14px_rgb(167_139_250/0.9),inset_10px_-10px_34px_-18px_rgb(56_189_248/0.7)]"
        />
        <motion.div
          aria-hidden="true"
          className="absolute inset-[4%] rounded-full border border-dashed border-violet-500/30"
          style={{ rotateX: 72, rotateY: 8 }}
          animate={reduce ? undefined : { rotateZ: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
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
                className={`absolute left-0 top-0 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs font-medium shadow-sm transition-colors duration-300 will-change-transform ${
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
      <p
        aria-hidden="true"
        className="flex items-center justify-center gap-2 text-xs text-[var(--muted)]"
      >
        <Rotate3d size={14} />
        Drag to spin
      </p>
    </div>
  );
}
