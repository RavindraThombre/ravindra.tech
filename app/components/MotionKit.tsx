"use client";

/**
 * motion-kit — shared animation building blocks for every portfolio section.
 *
 *  <Section>     section wrapper with a cursor-following spotlight
 *  <TiltCard>    3D tilt toward the cursor + soft glare highlight
 *  <Depth>       lifts a child off a TiltCard in 3D (translateZ)
 *  <Magnetic>    element that gently pulls toward the cursor (buttons, icons)
 *  blurUp / flipUp / stagger   reveal variants for whileInView
 *
 * All effects switch off automatically for prefers-reduced-motion.
 */

import { type MouseEvent, type ReactNode, type CSSProperties } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Variants                                                          */
/* ------------------------------------------------------------------ */

export const ease = [0.22, 1, 0.36, 1] as const;

export const stagger = (step = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Fade + rise + un-blur. The default reveal for text. */
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

/** Card swings up from a tilted 3D plane. The default reveal for cards. */
export const flipUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    rotateX: -28,
    transformPerspective: 1000,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transformPerspective: 1000,
    transition: { duration: 0.8, ease },
  },
};

/** Shared whileInView props. Spread onto any motion element. */
export function useReveal(amount = 0.2) {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? false : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: { once: true, amount },
  };
}

/* ------------------------------------------------------------------ */
/*  Section with cursor spotlight                                     */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  className = "",
  children,
  glow = "rgba(124, 58, 237, 0.08)",
}: {
  id: string;
  className?: string;
  children: ReactNode;
  glow?: string;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-800);
  const my = useMotionValue(-800);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;

  function onMove(e: MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <section
      id={id}
      onMouseMove={onMove}
      className={`relative isolate scroll-mt-24 overflow-hidden ${className}`}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
          style={{ background: bg }}
        />
      )}
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3D tilt card with glare                                           */
/* ------------------------------------------------------------------ */

export function TiltCard({
  children,
  className = "",
  max = 7,
  glare = true,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** max tilt in degrees */
  max?: number;
  glare?: boolean;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);

  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${gx} ${gy}, rgba(139, 92, 246, 0.14), transparent 65%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        reduce
          ? style
          : {
              ...style,
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
      className={`group/tilt relative ${className}`}
    >
      {children}
      {glare && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{ background: glareBg }}
        />
      )}
    </motion.div>
  );
}

/** Pushes its children toward the viewer inside a TiltCard. */
export function Depth({
  z = 24,
  children,
  className = "",
}: {
  z?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Magnetic pull                                                     */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  strength = 0.25,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
