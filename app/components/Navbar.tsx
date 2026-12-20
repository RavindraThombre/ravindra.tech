"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Magnetic, useReducedMotion } from "@/app/components/MotionKit";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/*  Which section is on screen?                                        */
/* ------------------------------------------------------------------ */

/** A section counts as current once its top passes this share of the screen. */
const READING_LINE = 0.4;

/**
 * Measured from the real positions on every scroll, so it cannot get stuck on
 * an old section after a fast scroll, a jump or late-loading content.
 */
function findCurrentSection() {
  const found = navLinks
    .map(({ href }) => ({ href, el: document.getElementById(href.slice(1)) }))
    .flatMap(({ href, el }) =>
      el ? [{ href, top: el.getBoundingClientRect().top }] : [],
    )
    .sort((a, b) => a.top - b.top);
  if (!found.length) return null;

  // at the very end of the page a short last section may never reach the line
  const { scrollHeight } = document.documentElement;
  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= scrollHeight - 4
  ) {
    return found[found.length - 1].href;
  }
  const line = window.innerHeight * READING_LINE;
  return (found.filter(({ top }) => top <= line).pop() ?? found[0]).href;
}

function useCurrentSection() {
  const [active, setActive] = useState("#home");
  /** While a clicked link is scrolling, keep its target highlighted. */
  const travelling = useRef(false);
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (travelling.current) return;
        const current = findCurrentSection();
        if (current) setActive(current);
      });
    };
    const arrive = () => {
      travelling.current = false;
      update();
    };
    const onScroll = () => {
      if (travelling.current) {
        clearTimeout(settle.current);
        settle.current = setTimeout(arrive, 160);
      }
      update();
    };
    // sections can change height while images, data or 3D load
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("nav:arrive", arrive);
    update();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle.current);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      window.removeEventListener("nav:arrive", arrive);
    };
  }, []);

  const travelTo = useCallback((href: string) => {
    if (!document.getElementById(href.slice(1))) return;
    travelling.current = true;
    setActive(href);
    clearTimeout(settle.current);
    // in case the page is already there and no scroll event follows
    settle.current = setTimeout(
      () => window.dispatchEvent(new Event("nav:arrive")),
      500,
    );
  }, []);

  return { active, travelTo, travelling };
}

/* ------------------------------------------------------------------ */
/*  Mobile menu motion: every row unfolds like a hinged panel          */
/* ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const;

const menu: Variants = {
  closed: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease,
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

const menuItem: Variants = {
  closed: { opacity: 0, rotateX: -75, transformPerspective: 700 },
  open: {
    opacity: 1,
    rotateX: 0,
    transformPerspective: 700,
    transition: { duration: 0.5, ease },
  },
};

/** Keeps only a thin ring of the rim-light gradient. */
const ring: CSSProperties = {
  background:
    "radial-gradient(260px circle at var(--rim-x, 50%) var(--rim-y, 100%), rgb(167 139 250 / 0.95), rgb(56 189 248 / 0.4) 45%, transparent 72%)",
  WebkitMask:
    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
};

/* ------------------------------------------------------------------ */

export default function Navbar() {
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { active, travelTo, travelling } = useCurrentSection();

  function go(href: string) {
    setMobileOpen(false);
    setHidden(false);
    travelTo(href);
  }

  /* Compact after 24px, hide when scrolling down, show when scrolling up */
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // stay visible while a clicked link scrolls to its section
    setHidden(!mobileOpen && !travelling.current && y > prev && y > 400);
  });

  /* Close the mobile menu with Escape */
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  /* The bar is a slab that tilts toward the cursor */
  const bar = useRef<HTMLDivElement>(null);
  const spring = { stiffness: 90, damping: 16, mass: 0.7 };
  const tiltX = useSpring(0, spring);
  const tiltY = useSpring(0, spring);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !bar.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    tiltX.set((0.5 - py) * 9);
    tiltY.set((px - 0.5) * 5);
    bar.current.style.setProperty("--rim-x", `${e.clientX - r.left}px`);
    bar.current.style.setProperty("--rim-y", `${e.clientY - r.top}px`);
  }
  function onLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
      animate={{ y: hidden && !reduce ? "-130%" : "0%" }}
      transition={{ duration: 0.45, ease }}
      onFocus={() => setHidden(false)}
    >
      <nav aria-label="Main navigation" className="container-width mx-auto">
        <div
          className="[perspective:1100px]"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <motion.div
            ref={bar}
            style={{ rotateX: tiltX, rotateY: tiltY }}
            className={`group/bar relative transition-[height] duration-300 [transform-style:preserve-3d] ${scrolled ? "h-14" : "h-16"}`}
          >
            {/* Thickness of the slab, seen below its front edge */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-[2px] -bottom-[5px] top-3 rounded-2xl bg-gradient-to-r from-violet-800 via-indigo-700 to-sky-800 transition-opacity duration-300 [transform:translateZ(-10px)] ${scrolled ? "opacity-90" : "opacity-55"}`}
            />
            {/* Front face */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 overflow-hidden rounded-2xl border border-[var(--border)] backdrop-blur-2xl transition-[background-color,box-shadow] duration-300 ${
                scrolled
                  ? "bg-[var(--background)]/90 shadow-2xl shadow-black/20"
                  : "bg-[var(--background)]/75 shadow-lg shadow-black/10"
              }`}
            >
              {/* light falling on the top edge */}
              <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/30" />
              {/* page scroll progress, like light running along the bottom edge */}
              <motion.span
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400"
                style={{ scaleX: progress }}
              />
            </span>
            {/* Rim light that follows the cursor */}
            <span
              aria-hidden="true"
              style={ring}
              className="pointer-events-none absolute -inset-px rounded-2xl p-[1.5px] opacity-0 transition-opacity duration-500 group-hover/bar:opacity-100"
            />

            {/* Everything you can click floats in front of the slab. Keep this layer
                flat: with preserve-3d here, browsers miss clicks and hovers on the links. */}
            <div className="relative flex h-full items-center justify-between px-3 [transform:translateZ(18px)] sm:px-4">
              {/* Brand */}
              <a
                href="#home"
                onClick={() => go("#home")}
                aria-label="Ravindra.Tech — home"
                className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <LogoCube progress={progress} still={reduce} />
                <span className="text-base font-bold tracking-tight sm:text-lg">
                  <span className="text-[var(--foreground)]">Ravindra</span>
                  <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                    .Tech
                  </span>
                </span>
              </a>

              {/* Desktop links: each one is a block that rolls over on hover */}
              <ul className="hidden items-center gap-1 lg:flex">
                {navLinks.map((link) => (
                  <NavBlock
                    key={link.href}
                    label={link.label}
                    href={link.href}
                    on={active === link.href}
                    onClick={() => go(link.href)}
                  />
                ))}
              </ul>

              {/* Actions */}
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <ThemeToggle />

                <div className="hidden sm:block">
                  <Magnetic strength={0.2}>
                    {/* a key with real travel: it sinks into its base when pressed */}
                    <a
                      href="#contact"
                      onClick={() => go("#contact")}
                      className="group relative inline-flex -translate-y-0.5 items-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold !text-white shadow-[0_4px_0_0_#3b1d8f,0_12px_18px_-6px_rgb(124_58_237/0.55)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow] duration-150 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:-translate-y-1 hover:shadow-[0_6px_0_0_#3b1d8f,0_16px_22px_-6px_rgb(124_58_237/0.65)] hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 active:translate-y-0.5 active:shadow-[0_1px_0_0_#3b1d8f,0_4px_8px_-4px_rgb(124_58_237/0.5)]"
                    >
                      <span className="relative">Let&apos;s talk</span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </Magnetic>
                </div>

                {/* Mobile menu button */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[0_3px_0_0_var(--border)] transition-[transform,box-shadow,color,border-color] duration-150 hover:border-violet-500 hover:text-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:translate-y-[3px] active:shadow-none lg:hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={mobileOpen ? "x" : "menu"}
                      initial={{ rotateY: -90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {mobileOpen ? (
                        <X size={20} aria-hidden="true" />
                      ) : (
                        <Menu size={20} aria-hidden="true" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              variants={menu}
              initial={reduce ? false : "closed"}
              animate="open"
              exit="closed"
              className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--background)]/95 p-2 shadow-[0_5px_0_0_#4338ca,0_24px_40px_-12px_rgb(0_0_0/0.45)] backdrop-blur-2xl lg:hidden"
            >
              <ul className="grid gap-1">
                {navLinks.map((link, i) => {
                  const on = active === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      variants={menuItem}
                      style={{ transformOrigin: "50% 0%" }}
                    >
                      <a
                        href={link.href}
                        onClick={() => go(link.href)}
                        aria-current={on ? "true" : undefined}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          on
                            ? "bg-gradient-to-r from-violet-600 to-indigo-600 !text-white shadow-[0_3px_0_0_#3b1d8f]"
                            : "!text-[var(--foreground)] hover:bg-[var(--surface)]"
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] ${on ? "text-white/70" : "text-[var(--muted)]"}`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                        {on && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.a
                variants={menuItem}
                href="#contact"
                onClick={() => go("#contact")}
                className="mb-1 mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-semibold !text-white shadow-[0_4px_0_0_#3b1d8f]"
              >
                Let&apos;s talk
                <ArrowUpRight size={16} aria-hidden="true" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}

/* ------------------------------------------------------------------ */
/*  Link block: front face at rest, violet face rolls up on hover.     */
/*  The current section sits on a raised key that slides between links */
/* ------------------------------------------------------------------ */

function NavBlock({
  label,
  href,
  on,
  onClick,
}: {
  label: string;
  href: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <li className="relative">
      {on && (
        <motion.span
          layoutId="nav-key"
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-gradient-to-b from-violet-500 to-indigo-600 shadow-[0_3px_0_0_#3b1d8f,0_10px_16px_-6px_rgb(124_58_237/0.6)] ring-1 ring-inset ring-white/25"
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
        />
      )}
      <a
        href={href}
        onClick={onClick}
        aria-current={on ? "true" : undefined}
        className="group/link relative block h-9 rounded-xl text-[13px] font-medium [perspective:500px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        <span
          className={`relative block h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] [transform:translateZ(-18px)] motion-reduce:transition-none ${
            on
              ? ""
              : "group-hover/link:[transform:translateZ(-18px)_rotateX(90deg)] motion-reduce:group-hover/link:[transform:translateZ(-18px)]"
          }`}
        >
          <span
            className={`flex h-full items-center px-4 transition-colors duration-300 [backface-visibility:hidden] [transform:translateZ(18px)] ${
              on
                ? "text-white"
                : "text-[var(--muted)] motion-reduce:group-hover/link:text-[var(--foreground)]"
            }`}
          >
            {label}
          </span>
          {!on && (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center rounded-xl border border-violet-500/40 bg-[var(--surface)] text-violet-500 opacity-0 transition-opacity duration-200 [backface-visibility:hidden] [transform:rotateX(-90deg)_translateZ(18px)] group-hover/link:opacity-100 motion-reduce:hidden"
            >
              {label}
            </span>
          )}
        </span>
      </a>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/*  Logo: a solid cube. One full turn from the top to the end of the   */
/*  page, plus a spin on hover.                                        */
/* ------------------------------------------------------------------ */

const cubeSides = [
  { turn: 0, className: "from-violet-500 to-indigo-600" },
  { turn: 90, className: "from-indigo-600 to-indigo-800" },
  { turn: 180, className: "from-violet-600 to-indigo-700" },
  { turn: 270, className: "from-violet-700 to-violet-900" },
];

function LogoCube({
  progress,
  still,
}: {
  progress: MotionValue<number>;
  still: boolean;
}) {
  const rest = useMotionValue(0);
  const turn = useTransform(
    () => -24 + (still ? rest.get() : progress.get() * 360),
  );

  return (
    <span className="ml-1.5 block h-7 w-7 [perspective:420px]">
      <motion.span
        style={{ rotateX: -16, rotateY: turn }}
        className="block h-full w-full [transform-style:preserve-3d]"
      >
        <span className="relative block h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none motion-reduce:group-hover:[transform:none]">
          {cubeSides.map((side) => (
            <span
              key={side.turn}
              className={`absolute inset-0 grid place-items-center rounded-[5px] bg-gradient-to-br text-white ring-1 ring-inset ring-white/20 [backface-visibility:hidden] ${side.className}`}
              style={{ transform: `rotateY(${side.turn}deg) translateZ(14px)` }}
            >
              <Code2 size={15} strokeWidth={2.5} aria-hidden="true" />
            </span>
          ))}
          <span
            className="absolute inset-0 rounded-[5px] bg-gradient-to-br from-violet-300 to-violet-500 [backface-visibility:hidden]"
            style={{ transform: "rotateX(90deg) translateZ(14px)" }}
          />
        </span>
      </motion.span>
    </span>
  );
}
