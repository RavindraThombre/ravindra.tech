"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp, ArrowUpRight, Code2, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  blurUp,
  Magnetic,
  stagger,
  useReveal,
} from "@/app/components/MotionKit";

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

  // Wordmark rises out of a tilted 3D plane as the footer scrolls in
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const rotateX = useTransform(progress, [0, 1], [65, 0]);
  const wordY = useTransform(progress, [0, 1], [120, 0]);
  const wordOpacity = useTransform(progress, [0, 0.4, 1], [0, 0.4, 1]);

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

        {/* ---------------- 3D wordmark ---------------- */}
        <div
          aria-hidden="true"
          className="mt-12 select-none [perspective:900px] sm:mt-16"
        >
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    rotateX,
                    y: wordY,
                    opacity: wordOpacity,
                    transformOrigin: "50% 100%",
                  }
            }
            className="flex justify-between leading-[0.8]"
          >
            {WORDMARK.split("").map((ch, i) => (
              <motion.span
                key={i}
                whileHover={
                  reduce ? undefined : { y: -14, rotateX: -25, scale: 1.04 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="inline-block bg-gradient-to-b from-[var(--foreground)] to-transparent bg-clip-text text-[clamp(3.5rem,15vw,12.5rem)] font-black tracking-[-0.04em] text-transparent opacity-[0.12] transition-opacity duration-300 hover:opacity-90 hover:[background-image:linear-gradient(to_bottom,#8b5cf6,#6366f1)]"
              >
                {ch}
              </motion.span>
            ))}
          </motion.div>
        </div>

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
