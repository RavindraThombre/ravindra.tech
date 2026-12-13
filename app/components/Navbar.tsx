"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Magnetic } from "@/app/components/MotionKit";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const menu: Variants = {
  closed: {
    opacity: 0,
    rotateX: -25,
    y: -12,
    transformPerspective: 900,
    transition: { duration: 0.2 },
  },
  open: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformPerspective: 900,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
};

const menuItem: Variants = {
  closed: { opacity: 0, x: -10 },
  open: { opacity: 1, x: 0 },
};

export default function Navbar() {
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  /* Scroll state: compact after 24px, hide when scrolling down, show when scrolling up */
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(!mobileOpen && y > prev && y > 400);
  });

  /* Highlight the section currently in view */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Close the mobile menu with Escape */
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
      animate={{ y: hidden && !reduce ? "-120%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav aria-label="Main navigation" className="container-width mx-auto">
        <div
          className={`relative flex items-center justify-between overflow-hidden rounded-2xl border px-3 backdrop-blur-2xl transition-all duration-300 sm:px-4 ${
            scrolled
              ? "h-14 border-[var(--border)] bg-[var(--background)]/85 shadow-xl shadow-black/[0.06]"
              : "h-16 border-transparent bg-[var(--background)]/50 shadow-none"
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Ravindra.Tech — home"
            className="group flex shrink-0 items-center gap-2.5 [perspective:400px]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25 transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none">
              <Code2 size={18} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="text-base font-bold tracking-tight sm:text-lg">
              <span className="text-[var(--foreground)]">Ravindra</span>
              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                .Tech
              </span>
            </span>
          </a>

          {/* Desktop links with sliding active pill */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const on = active === link.href;
              return (
                <li key={link.href} className="relative">
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-violet-500/10 ring-1 ring-inset ring-violet-500/20"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <a
                    href={link.href}
                    aria-current={on ? "true" : undefined}
                    className={`relative block rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      on
                        ? "!text-violet-500"
                        : "!text-[var(--muted)] hover:!text-[var(--foreground)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <Magnetic strength={0.3} className="hidden sm:inline-block">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold !text-white shadow-md shadow-violet-500/25 ring-1 ring-inset ring-white/15 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:shadow-lg hover:shadow-violet-500/35 hover:before:translate-x-full"
              >
                <span className="relative">Let&apos;s talk</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-violet-500 hover:text-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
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

          {/* Page scroll progress */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500"
            style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
          />
        </div>

        {/* Mobile menu — drops down in 3D */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              variants={menu}
              initial={reduce ? false : "closed"}
              animate="open"
              exit="closed"
              style={{ transformOrigin: "50% 0%" }}
              className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--background)]/95 p-2 shadow-2xl shadow-black/10 backdrop-blur-2xl lg:hidden"
            >
              <ul className="grid gap-0.5">
                {navLinks.map((link, i) => {
                  const on = active === link.href;
                  return (
                    <motion.li key={link.href} variants={menuItem}>
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          on
                            ? "bg-violet-500/10 !text-violet-500"
                            : "!text-[var(--foreground)] hover:bg-[var(--surface)]"
                        }`}
                      >
                        <span className="font-mono text-[11px] text-[var(--muted)]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                        {on && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-500" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.a
                variants={menuItem}
                href="#contact"
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-semibold !text-white"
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
