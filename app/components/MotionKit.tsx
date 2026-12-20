"use client";

/**
 * motion-kit — shared animation building blocks for every portfolio section.
 *
 *  <Section>     section wrapper with a cursor-following spotlight
 *  <TiltCard>    3D tilt toward the cursor + soft glare highlight
 *  <Depth>       lifts a child off a TiltCard in 3D (translateZ)
 *  <Magnetic>    element that gently pulls toward the cursor (buttons, icons)
 *  <Dolly>       brings a block out of depth as you scroll to it
 *  <RimLight>    light on a card's edge that follows the cursor
 *  <Backdrop>    out-of-focus layers that give a section depth
 *  blurUp / flipUp / stagger   reveal variants for whileInView
 *
 * All effects switch off automatically for prefers-reduced-motion.
 */

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Reduced motion                                                    */
/* ------------------------------------------------------------------ */

const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribeReduce(notify: () => void) {
  const media = window.matchMedia(REDUCE);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

/**
 * Use this instead of framer-motion's hook. It starts with the server's answer,
 * so visitors with reduced motion do not get a hydration error.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}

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
      className={`relative isolate scroll-mt-24 overflow-clip ${className}`}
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

/* ------------------------------------------------------------------ */
/*  Cinematic layer: depth on scroll, rim light, out-of-focus backdrop */
/* ------------------------------------------------------------------ */

/** 1 normally, 0 for reduced motion. A motion value, so it is safe to hydrate. */
function useMotionAmount() {
  const reduce = useReducedMotion();
  const amount = useMotionValue(1);
  useEffect(() => {
    amount.set(reduce ? 0 : 1);
  }, [amount, reduce]);
  return amount;
}

/**
 * Moves its children out of depth while they scroll into view, with a heavy
 * spring so it feels like a camera push instead of a pop-in.
 */
export function Dolly({
  children,
  className = "",
  depth = 260,
  turn = 0,
}: {
  children: ReactNode;
  className?: string;
  /** how far back it starts, in px */
  depth?: number;
  /** starting angle to the side, in degrees */
  turn?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const amount = useMotionAmount();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 100%", "start 62%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 0.8,
  });
  const away = useTransform(() => (1 - smooth.get()) * amount.get());

  const z = useTransform(away, (v) => v * -depth);
  const y = useTransform(away, (v) => v * 70);
  const rotateX = useTransform(away, (v) => v * -16);
  const rotateY = useTransform(away, (v) => v * turn);
  const opacity = useTransform(away, (v) => 1 - v * 0.8);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full"
        style={{ transformPerspective: 1200, z, y, rotateX, rotateY, opacity }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Put inside a rounded, bordered card. Nearby cards light up too, because it
 * follows the cursor across the whole section.
 */
export function RimLight({ size = 320 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("section");
    if (!el || !area) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--rim-x", `${e.clientX - r.left}px`);
        el.style.setProperty("--rim-y", `${e.clientY - r.top}px`);
        el.style.opacity = "1";
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.opacity = "0";
    };
    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-px z-10 rounded-[inherit] p-[1.5px] opacity-0 transition-opacity duration-500"
      style={{
        background: `radial-gradient(${size}px circle at var(--rim-x, 50%) var(--rim-y, 0%), rgb(167 139 250 / 0.95), rgb(56 189 248 / 0.4) 45%, transparent 72%)`,
        // keep only the 1.5px ring between the padding box and the border box
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
      }}
    />
  );
}

export type BackdropLayer = {
  /** pane = blurred glass with code on it, beam = tall studio light */
  kind: "pane" | "beam";
  /** position and size, e.g. "right-[-4%] top-24 h-64 w-80" */
  className: string;
  /** 0.2 = far away, barely moves. 1 and more = close to the lens, moves fast. */
  depth: number;
};

/** Decorative depth behind a section. Reacts to scroll and cursor. Desktop only. */
export function Backdrop({ layers }: { layers: BackdropLayer[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const amount = useMotionAmount();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scroll = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const mx = useSpring(0, { stiffness: 28, damping: 14 });
  const my = useSpring(0, { stiffness: 28, damping: 14 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-clip lg:block"
    >
      {layers.map((layer, i) => (
        <BackdropItem
          key={i}
          layer={layer}
          scroll={scroll}
          mx={mx}
          my={my}
          amount={amount}
        />
      ))}
    </div>
  );
}

const codeBars = [
  [22, 38, "bg-violet-400"],
  [34, 46, "bg-sky-400"],
  [30, 30, "bg-emerald-400"],
  [24, 50, "bg-violet-400"],
  [38, 28, "bg-sky-400"],
] as const;

function BackdropItem({
  layer,
  scroll,
  mx,
  my,
  amount,
}: {
  layer: BackdropLayer;
  scroll: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  amount: MotionValue<number>;
}) {
  const { kind, depth, className } = layer;
  const reduce = useReducedMotion();
  const x = useTransform(() => mx.get() * depth * -46 * amount.get());
  const y = useTransform(
    () =>
      ((0.5 - scroll.get()) * depth * 320 + my.get() * depth * -28) *
      amount.get(),
  );
  // the closer to the lens, the softer
  const blur = 5 + depth * 7;

  return (
    <motion.div className={`absolute ${className}`} style={{ x, y }}>
      {/* slow drift, so the background is never completely still */}
      <motion.div
        className="h-full w-full"
        animate={
          reduce
            ? undefined
            : {
                transform: [
                  "translate(0px, 0px) rotate(0deg)",
                  `translate(${18 * depth + 10}px, ${-34 * depth - 14}px) rotate(3deg)`,
                  "translate(0px, 0px) rotate(0deg)",
                ],
              }
        }
        transition={{
          duration: 11 + depth * 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {kind === "beam" ? (
          <div className="h-full w-full rounded-full bg-gradient-to-b from-transparent via-violet-500/25 to-transparent blur-2xl dark:via-violet-500/40" />
        ) : (
          <div
            className="flex h-full w-full flex-col justify-center gap-[7%] rounded-3xl border border-violet-400/30 bg-gradient-to-br from-violet-500/10 to-indigo-500/[0.04] px-[12%] opacity-50 [transform:perspective(900px)_rotateY(-18deg)_rotateX(6deg)]"
            style={{ filter: `blur(${blur}px)` }}
          >
            {codeBars.map(([a, b, color], i) => (
              <div key={i} className="flex h-[5%] gap-[4%]">
                <span
                  className={`rounded-full opacity-70 ${color}`}
                  style={{ width: `${a}%` }}
                />
                <span
                  className="rounded-full bg-[var(--muted)] opacity-30"
                  style={{ width: `${b}%` }}
                />
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
