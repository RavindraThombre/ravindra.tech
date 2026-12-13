"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Pause, Play } from "lucide-react";
import { services } from "@/app/data/services";
import {
  blurUp,
  Depth,
  ease,
  flipUp,
  Magnetic,
  Section,
  stagger,
  TiltCard,
  useReveal,
} from "../MotionKit";

type Service = (typeof services)[number];

const AUTOPLAY_MS = 6000;
const VISIBLE_BEHIND = 2; // cards peeking behind the active one

/* ------------------------------------------------------------------ */

export default function ServicesSection() {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.25);
  const total = services.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) => setActive((a) => (a + dir + total) % total),
    [total],
  );

  // Autoplay (stops on hover, when paused, or for reduced motion)
  const running = !paused && !hovering && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, running, go]);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  }

  return (
    <Section
      id="services"
      className="bg-[var(--background)] pb-12 pt-10 sm:pb-16 sm:pt-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-40 -z-20 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[120px]"
      />

      <div className="container-width mx-auto grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* ---------------- LEFT: intro + service tabs ---------------- */}
        <motion.div variants={stagger(0.09)} {...reveal} className="min-w-0">
          <motion.p
            variants={blurUp}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500"
          >
            <span aria-hidden="true" className="h-px w-8 bg-violet-500/60" />
            Services
          </motion.p>

          <motion.h2
            variants={flipUp}
            style={{ transformOrigin: "50% 100%" }}
            className="mt-5 max-w-[14ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]"
          >
            What I can{" "}
            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
              build for you.
            </span>
          </motion.h2>

          <motion.p
            variants={blurUp}
            className="mt-6 max-w-md text-[15px] leading-7 text-[var(--muted)]"
          >
            I help businesses and individuals turn ideas into working digital
            products — designed with care and engineered to last.
          </motion.p>

          {/* Tabs (desktop) */}
          <motion.ul
            variants={blurUp}
            className="mt-8 hidden space-y-0.5 lg:block"
            aria-label="Services"
          >
            {services.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? "true" : undefined}
                    className={`group relative flex w-full items-center gap-3 rounded-lg py-1.5 pl-3 pr-2 text-left text-sm transition-colors ${
                      on
                        ? "text-[var(--foreground)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="service-tab"
                        className="absolute inset-0 -z-10 rounded-lg bg-violet-500/10"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-300 ${
                        on
                          ? "w-6 bg-violet-500"
                          : "w-3 bg-[var(--border)] group-hover:w-5"
                      }`}
                    />
                    <span className="font-mono text-xs opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </button>
                </li>
              );
            })}
          </motion.ul>

          <motion.div variants={blurUp} className="mt-8">
            <Magnetic strength={0.3}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold !text-white shadow-lg shadow-violet-600/25 ring-1 ring-inset ring-white/15 transition-shadow hover:shadow-xl hover:shadow-violet-600/35"
              >
                Start a project
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* ---------------- RIGHT: 3D deck slider ---------------- */}
        <motion.div
          variants={flipUp}
          {...reveal}
          className="min-w-0"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Services slider"
            tabIndex={0}
            onKeyDown={onKey}
            className="rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            {/* All cards share one grid cell, so the deck is as tall as the tallest card */}
            <div className="grid pt-8 [perspective:1400px]">
              {services.map((service, i) => {
                const offset = (i - active + total) % total;
                return (
                  <DeckCard
                    key={service.id}
                    service={service}
                    index={i}
                    total={total}
                    offset={offset}
                    onDragEnd={onDragEnd}
                  />
                );
              })}
            </div>

            <p className="sr-only" aria-live="polite">
              {`Service ${active + 1} of ${total}: ${services[active].title}`}
            </p>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex gap-2">
              <NavButton label="Previous service" onClick={() => go(-1)}>
                <ArrowLeft size={17} aria-hidden="true" />
              </NavButton>
              <NavButton label="Next service" onClick={() => go(1)}>
                <ArrowRight size={17} aria-hidden="true" />
              </NavButton>
            </div>

            {/* Dots with autoplay progress */}
            <div
              className="flex flex-1 items-center gap-1.5"
              role="tablist"
              aria-label="Choose a service"
            >
              {services.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-label={s.title}
                    onClick={() => setActive(i)}
                    className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                      on
                        ? "w-10 bg-violet-500/20"
                        : "w-1.5 bg-[var(--border)] hover:bg-violet-500/40"
                    }`}
                  >
                    {on && (
                      <motion.span
                        key={`${active}-${running}`}
                        className="absolute inset-y-0 left-0 bg-violet-500"
                        initial={{ width: running ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: running ? AUTOPLAY_MS / 1000 : 0,
                          ease: "linear",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-[var(--muted)]">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            {!reduce && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--muted)] transition-colors hover:bg-violet-500/10 hover:text-violet-500"
              >
                {paused ? (
                  <Play size={14} aria-hidden="true" />
                ) : (
                  <Pause size={14} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* ---------------- CTA with 3D grid floor ---------------- */}
      <div className="container-width mx-auto mt-14">
        <CtaPortal />
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Deck card: front card is live; the next two peek behind it in 3D;  */
/*  the previous card flies out to the left.                           */
/* ------------------------------------------------------------------ */

function DeckCard({
  service,
  index,
  total,
  offset,
  onDragEnd,
}: {
  service: Service;
  index: number;
  total: number;
  offset: number;
  onDragEnd: (e: unknown, info: PanInfo) => void;
}) {
  const reduce = useReducedMotion();
  const Icon = service.icon;
  const isFront = offset === 0;
  const isPrev = offset === total - 1 && total > 2;
  const isBehind = offset > 0 && offset <= VISIBLE_BEHIND && !isPrev;

  let target;
  if (isFront) {
    target = {
      x: "0%",
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      opacity: 1,
      zIndex: 30,
    };
  } else if (isPrev) {
    target = {
      x: "-110%",
      y: 0,
      scale: 0.9,
      rotateX: 0,
      rotateY: 35,
      opacity: 0,
      zIndex: 40,
    };
  } else if (isBehind) {
    target = {
      x: "0%",
      y: -offset * 22,
      scale: 1 - offset * 0.06,
      rotateX: 6,
      rotateY: 0,
      opacity: 1 - offset * 0.3,
      zIndex: 30 - offset,
    };
  } else {
    target = {
      x: "0%",
      y: -(VISIBLE_BEHIND + 1) * 22,
      scale: 1 - (VISIBLE_BEHIND + 1) * 0.06,
      rotateX: 6,
      rotateY: 0,
      opacity: 0,
      zIndex: 0,
    };
  }

  return (
    <motion.div
      className="[grid-area:1/1]"
      style={{ transformOrigin: "50% 0%" }}
      initial={false}
      animate={target}
      transition={reduce ? { duration: 0 } : { duration: 0.7, ease }}
      aria-hidden={!isFront}
      inert={!isFront ? true : undefined}
      drag={isFront && !reduce ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.25}
      onDragEnd={onDragEnd}
    >
      <TiltCard
        max={isFront ? 4 : 0}
        glare={isFront}
        className={`h-full rounded-3xl border bg-[var(--surface)] shadow-xl shadow-black/[0.06] transition-[border-color,box-shadow] duration-300 ${
          isFront
            ? "cursor-grab border-[var(--border)] hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/[0.1] active:cursor-grabbing"
            : "pointer-events-none border-[var(--border)]"
        }`}
      >
        <article className="group grid h-full gap-8 p-6 sm:p-8 md:grid-cols-[1.05fr_1fr]">
          {/* Left: what it is */}
          <div className="flex flex-col">
            <Depth z={40} className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-500 transition-all duration-500 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-violet-500/30">
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-[var(--muted)]">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </Depth>

            <Depth z={28} className="mt-5">
              <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)] sm:text-xl">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {service.description}
              </p>
            </Depth>

            <Depth z={16} className="mt-auto pt-6">
              <ul className="flex flex-wrap gap-1.5">
                {service.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Depth>
          </div>

          {/* Right: what you get */}
          <Depth z={22}>
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                What I deliver
              </p>
              <ul className="mt-4 space-y-3">
                {service.features.map((f, fi) => (
                  <motion.li
                    key={f}
                    className="flex items-start gap-3"
                    initial={false}
                    animate={
                      isFront
                        ? { opacity: 1, x: 0, filter: "blur(0px)" }
                        : { opacity: 0, x: 12, filter: "blur(4px)" }
                    }
                    transition={{
                      duration: 0.45,
                      delay: isFront && !reduce ? 0.25 + fi * 0.07 : 0,
                      ease,
                    }}
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-500/10 text-violet-500">
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-6 text-[var(--foreground)]">
                      {f}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Depth>
        </article>
      </TiltCard>
    </motion.div>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Magnetic strength={0.35}>
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-violet-500/60 hover:bg-violet-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        {children}
      </button>
    </Magnetic>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA: card with an endless 3D perspective grid floor                */
/* ------------------------------------------------------------------ */

function CtaPortal() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={flipUp}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      style={{ transformOrigin: "50% 100%" }}
    >
      <TiltCard
        max={3}
        className="rounded-3xl border border-violet-500/25 bg-[var(--surface)] shadow-2xl shadow-violet-500/[0.08]"
      >
        <div className="relative isolate overflow-hidden rounded-3xl px-6 pb-36 pt-14 text-center sm:px-12 sm:pb-44 sm:pt-16">
          {/* 3D grid floor */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-56 overflow-hidden [perspective:420px] sm:h-64"
          >
            <motion.div
              className="absolute -inset-x-1/2 -bottom-1/2 top-0 origin-bottom"
              style={{
                transform: "rotateX(62deg)",
                backgroundImage:
                  "linear-gradient(rgba(139,92,246,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.45) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
                maskImage:
                  "linear-gradient(to top, black 20%, transparent 85%)",
                WebkitMaskImage:
                  "linear-gradient(to top, black 20%, transparent 85%)",
              }}
              animate={
                reduce ? undefined : { backgroundPositionY: ["0px", "44px"] }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-x-0 bottom-24 mx-auto h-24 w-2/3 rounded-full bg-violet-500/30 blur-3xl" />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500">
              Have a project in mind?
            </p>
            <h3 className="mx-auto mt-4 max-w-[20ch] text-2xl font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-3xl">
              Let&apos;s turn your idea into a working product.
            </h3>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
              Tell me what you&apos;re building — I&apos;ll get back with a
              plan, timeline and the right stack for it.
            </p>
          </div>

          <div className="mt-8">
            <Magnetic strength={0.35}>
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-xl shadow-violet-600/30 ring-1 ring-inset ring-white/15 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
              >
                <span className="relative">Discuss your project</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="relative transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Magnetic>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
