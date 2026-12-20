"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Code2, Mail, Rotate3d } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  blurUp,
  Magnetic,
  stagger,
  useReducedMotion,
  useReveal,
} from "@/app/components/MotionKit";

const FooterScene = dynamic(() => import("./FooterScene"), { ssr: false });

/* ------------------------------------------------------------------ */
/*  Content                                                           */
/* ------------------------------------------------------------------ */

const EMAIL = "ravindrathombre66@gmail.com";
const COPYRIGHT_YEAR = 2026;
const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/RavindraThombre",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ravindra-thombre-3823371ba/",
    icon: FaLinkedin,
  },
  { label: "Email", href: `mailto:${EMAIL}`, icon: Mail },
];

const WORDMARK = "RAVINDRA";

/* ------------------------------------------------------------------ */

export default function Footer() {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.2);

  // 0 when the footer appears, 1 at the end of the page. Drives the 3D letters.
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.8,
  });

  // Page scroll progress for the back-to-top ring
  const { scrollYProgress: page } = useScroll();
  const ring = useSpring(page, { stiffness: 120, damping: 25 });

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-violet-500/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-[100px]"
      />

      <div className="container-width mx-auto">
        {/* ---------------- Main columns ---------------- */}
        <motion.div
          variants={stagger(0.08)}
          {...reveal}
          className="grid gap-10 pt-12 sm:pt-14 lg:grid-cols-12 lg:gap-12"
        >
          {/* Brand */}
          <motion.div variants={blurUp} className="lg:col-span-5">
            <Link
              href="#home"
              aria-label="Ravindra.Tech — back to top"
              className="group inline-flex items-center gap-2.5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25 transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                <Code2 size={20} aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight text-[var(--foreground)]">
                Ravindra
                <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                  .Tech
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
              Full-stack engineer building fast, reliable web products — from
              interface to API to database.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
            </span>
          </motion.div>

          {/* Explore */}
          <motion.nav
            variants={blurUp}
            aria-label="Footer"
            className="lg:col-span-3"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Explore
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm !text-[var(--muted)] transition-colors hover:!text-[var(--foreground)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-2 bg-violet-500/50 transition-all duration-300 group-hover:w-4 group-hover:bg-violet-500"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Connect */}
          <motion.div variants={blurUp} className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Get in touch
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold !text-[var(--foreground)] transition-colors hover:!text-violet-500"
            >
              {EMAIL}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <div className="mt-5 flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => {
                const external = !href.startsWith("mailto:");
                return (
                  <Magnetic key={label} strength={0.35}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      title={label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--background)] !text-[var(--muted)] transition-colors hover:border-violet-500/60 hover:bg-violet-500 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ---------------- 3D wordmark, as wide as the page ---------------- */}
      <Wordmark progress={progress} />

      <div className="container-width mx-auto">
        {/* ---------------- Bottom bar ---------------- */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] py-6 sm:flex-row">
          <p className="text-xs text-[var(--muted)]">
            © {COPYRIGHT_YEAR}{" "}
            <span className="font-semibold text-[var(--foreground)]">
              Ravindra Thombre
            </span>
            . All rights reserved.
          </p>

          <p className="text-xs text-[var(--muted)]">
            Built with Next.js, Tailwind CSS & Framer Motion
          </p>

          <Magnetic strength={0.4}>
            <a
              href="#home"
              aria-label="Back to top"
              className="group relative grid h-12 w-12 place-items-center rounded-full !text-[var(--muted)] transition-colors hover:!text-violet-500"
            >
              {/* Scroll progress ring */}
              <svg
                viewBox="0 0 48 48"
                className="absolute inset-0 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: reduce ? page : ring }}
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
              <ArrowUp
                size={17}
                aria-hidden="true"
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Wordmark: a real 3D model, or the flat letters when 3D is off      */
/* ------------------------------------------------------------------ */

let webgl: boolean | undefined;
/** True only with a real graphics chip. Drawing 3D on the processor would freeze the page. */
function hasWebGL() {
  if (webgl === undefined) {
    try {
      const gl = document
        .createElement("canvas")
        .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      const info = gl?.getExtension("WEBGL_debug_renderer_info");
      const chip =
        gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      webgl =
        !!gl &&
        !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(chip);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
const noSubscription = () => () => {};

const DRAG = {
  speed: 4, // radians for a drag across the whole screen
  maxTilt: 0.3,
  release: { type: "spring" as const, stiffness: 14, damping: 9, mass: 1.2 },
};

function Wordmark({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const supported = useSyncExternalStore<boolean | null>(
    noSubscription,
    hasWebGL,
    () => null,
  );
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(false); // load the 3D code only when it is needed
  const [active, setActive] = useState(false); // render only while visible

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = new IntersectionObserver(
      ([e]) => e.isIntersecting && setNear(true),
      {
        rootMargin: "900px",
      },
    );
    const show = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    load.observe(el);
    show.observe(el);
    return () => {
      load.disconnect();
      show.disconnect();
    };
  }, []);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const drag = useMemo(() => ({ x: dragX, y: dragY }), [dragX, dragY]);
  const from = useRef({ id: -1, px: 0, py: 0, x: 0, y: 0 });

  function onDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    dragX.stop();
    dragY.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    from.current = {
      id: e.pointerId,
      px: e.clientX,
      py: e.clientY,
      x: dragX.get(),
      y: dragY.get(),
    };
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const f = from.current;
    if (f.id !== e.pointerId) return;
    dragX.set(f.x + ((e.clientX - f.px) / window.innerWidth) * DRAG.speed);
    const tilt =
      f.y + ((e.clientY - f.py) / window.innerHeight) * DRAG.speed * 0.4;
    dragY.set(Math.max(-0.1, Math.min(DRAG.maxTilt, tilt)));
  }
  function onUp(e: PointerEvent<HTMLDivElement>) {
    if (from.current.id !== e.pointerId) return;
    from.current.id = -1;
    const turn = Math.PI * 2;
    animate(dragX, Math.round(dragX.get() / turn) * turn, DRAG.release);
    animate(dragY, 0, DRAG.release);
  }

  if (supported === false || reduce || failed)
    return <FlatWordmark progress={progress} still={reduce} />;

  return (
    <div
      ref={ref}
      data-footer-word
      aria-hidden="true"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative mt-4 h-[clamp(190px,30vw,430px)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      {near && (
        <FooterScene
          word={WORDMARK}
          progress={progress}
          drag={drag}
          active={active}
          onFail={() => setFailed(true)}
        />
      )}
      {/* the reflection fades into the floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[var(--surface)] to-transparent" />
      <p className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
        <Rotate3d size={14} />
        Drag to rotate
      </p>
    </div>
  );
}

function FlatWordmark({
  progress,
  still,
}: {
  progress: MotionValue<number>;
  still: boolean;
}) {
  const rotateX = useTransform(progress, [0, 1], [65, 0]);
  const y = useTransform(progress, [0, 1], [120, 0]);
  const opacity = useTransform(progress, [0, 0.4, 1], [0, 0.4, 1]);

  return (
    <div
      aria-hidden="true"
      className="container-width mx-auto mt-12 select-none [perspective:900px] sm:mt-16"
    >
      <motion.div
        style={
          still
            ? undefined
            : { rotateX, y, opacity, transformOrigin: "50% 100%" }
        }
        className="flex justify-between leading-[0.8]"
      >
        {WORDMARK.split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block bg-gradient-to-b from-[var(--foreground)] to-transparent bg-clip-text text-[clamp(2.6rem,13vw,12.5rem)] font-black tracking-[-0.04em] text-transparent opacity-[0.12]"
          >
            {ch}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
