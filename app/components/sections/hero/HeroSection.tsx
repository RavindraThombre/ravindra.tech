"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  MotionConfig,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Download,
  MapPin,
  Rotate3d,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Magnetic } from "../../MotionKit";
import HeroFallback, { FeaturedChip } from "./HeroFallback";
import { FILM, clamp01, layers, profile, ramp, stack } from "./heroConfig";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

/* ------------------------------------------------------------------ */
/*  Layout. Plain CSS, so the page height is right before any JS runs. */
/* ------------------------------------------------------------------ */

const css = `
.hero-film { --gap: 1; }
.hero-stage { min-height: 100vh; min-height: 100svh; }
.hero-grab, .hero-film[data-view="film"] .hero-stage { cursor: grab; }
.hero-film[data-view="film"] [data-copy] { cursor: auto; }
.hero-grab[data-dragging], .hero-film[data-view="film"] .hero-stage[data-dragging] { cursor: grabbing; user-select: none; -webkit-user-select: none; }
.hero-grab, .hero-film[data-view="film"] .hero-stage { touch-action: pan-y; }
.hero-headline { font-size: clamp(2.15rem, 4.4vw, 3.6rem); }
@media (prefers-reduced-motion: no-preference) {
  @media ${FILM.query} {
    .hero-film[data-mode="film"] { height: ${FILM.scrollLength}; }
    .hero-film[data-mode="film"] .hero-stage { position: sticky; top: 0; height: 100vh; overflow: hidden; }
    .hero-film[data-mode="film"] .hero-grid { grid-template-columns: 1fr 1fr; }
    .hero-film[data-mode="film"] .hero-headline { font-size: min(clamp(2.15rem, 4.4vw, 3.6rem), 7vh); }
  }
  @media (min-width: 768px) and (min-height: 620px) and (max-height: 860px) {
    .hero-film[data-mode="film"] { --gap: 0.6; }
  }
  /* short laptop windows: everything tighter, so it all fits on one screen */
  @media (min-width: 960px) and (min-height: 440px) and (max-height: 700px) {
    .hero-film[data-mode="film"] { --gap: 0.5; }
    .hero-film[data-mode="film"] .hero-stage { padding-top: 5.25rem; padding-bottom: 0.75rem; }
    .hero-film[data-mode="film"] .hero-headline { font-size: clamp(1.9rem, 7.4vh, 3rem); }
    .hero-film[data-mode="film"] .hero-text { font-size: 0.9rem; line-height: 1.6rem; }
    .hero-film[data-mode="film"] .hero-hint { display: none; }
    .hero-film[data-mode="film"] .hero-chip { bottom: 1rem; }
  }
  /* very short: the orbiting tiles already show the stack */
  @media (min-width: 960px) and (min-height: 440px) and (max-height: 560px) {
    .hero-film[data-mode="film"] { --gap: 0.4; }
    .hero-film[data-mode="film"] .hero-stack { display: none; }
  }
  @media (min-width: 768px) and (min-height: 620px) and (max-aspect-ratio: 23/20) {
    .hero-film[data-mode="film"] .hero-stage { align-items: flex-start; }
    .hero-film[data-mode="film"] .hero-grid { grid-template-columns: 1fr; }
  }
}
`;

/* ------------------------------------------------------------------ */
/*  Browser checks, safe for hydration (the server answer is used first) */
/* ------------------------------------------------------------------ */

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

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

/* ------------------------------------------------------------------ */
/*  Motion: text is visible from the first paint, it only slides       */
/* ------------------------------------------------------------------ */

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { y: 14 },
  visible: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/** Opacity plus a visibility that takes invisible links out of the tab order. */
function useFade(opacity: MotionValue<number>) {
  const visibility = useTransform(opacity, (v) =>
    v < 0.02 ? "hidden" : "visible",
  );
  return { opacity, visibility };
}

/* ------------------------------------------------------------------ */

type View = "pending" | "film" | "compact" | "fallback";

export default function HeroSection() {
  const section = useRef<HTMLElement>(null);

  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const wide = useMedia(FILM.query);
  const supported = useSyncExternalStore<boolean | null>(
    noSubscription,
    hasWebGL,
    () => null,
  );
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [start, setStart] = useState(false);
  const [active, setActive] = useState(true);

  const view: View =
    supported === null
      ? "pending"
      : reduced || failed || !supported
        ? "fallback"
        : wide
          ? "film"
          : "compact";

  /* one smoothed progress value drives text, camera and scene */
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, FILM.scroll);
  const { scrollYProgress: exit } = useScroll({
    target: section,
    offset: ["end end", "end start"],
  });

  /* scroll effects apply only while the film layout is on */
  const filmOn = useMotionValue(0);
  useEffect(() => {
    filmOn.set(view === "film" ? 1 : 0);
  }, [filmOn, view]);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const hint = useMotionValue(1);
  const drag = useMemo(() => ({ x: dragX, y: dragY }), [dragX, dragY]);

  const { copyOut, captionsOut, chipIn, sceneOut } = FILM.timings;
  const copy = useFade(
    useTransform(() => (filmOn.get() ? 1 - ramp(progress.get(), copyOut) : 1)),
  );
  const copyY = useTransform(() =>
    filmOn.get() ? ramp(progress.get(), copyOut) * -40 : 0,
  );
  const chip = useFade(
    useTransform(() => {
      const p = progress.get();
      return filmOn.get()
        ? Math.max(1 - ramp(p, [0.1, 0.22]), ramp(p, chipIn))
        : 1;
    }),
  );
  const floor = useTransform(() =>
    filmOn.get() ? ramp(progress.get(), sceneOut) : 0,
  );
  const sceneOpacity = useTransform(() =>
    filmOn.get() ? 1 - clamp01(exit.get() / 0.65) : 1,
  );
  const hintOpacity = useTransform(
    () => hint.get() * (1 - ramp(progress.get(), [0.04, 0.14])),
  );
  const captions = useTransform(() => 1 - ramp(progress.get(), captionsOut));

  /* load the 3D code only after the page itself has finished loading */
  useEffect(() => {
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const begin = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => setStart(true), {
          timeout: 2000,
        });
      } else {
        timer = setTimeout(() => setStart(true), 300); // Safari
      }
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    return () => {
      window.removeEventListener("load", begin);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  /* pause rendering while the hero is off-screen */
  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setActive(entry.isIntersecting),
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  /* development only: name the parent that would break position: sticky */
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    let parent = section.current?.parentElement;
    while (parent && parent !== document.body) {
      if (/hidden|auto|scroll/.test(getComputedStyle(parent).overflow)) {
        console.warn(
          "[Hero] This parent breaks the sticky 3D hero. Use overflow-x: clip instead:",
          parent,
        );
      }
      parent = parent.parentElement;
    }
  }, []);

  /* drag to rotate: starts anywhere on the stage except on text and links */
  function onDragStart(e: PointerEvent<HTMLElement>) {
    if (view !== "film" && view !== "compact") return;
    if (
      e.button !== 0 ||
      (e.target as Element).closest("a, button, [data-copy]")
    )
      return;
    const stage = e.currentTarget;
    const id = e.pointerId;
    const from = {
      px: e.clientX,
      py: e.clientY,
      x: dragX.get(),
      y: dragY.get(),
    };
    const { drag: speed, maxTilt, release } = FILM.turn;
    dragX.stop();
    dragY.stop();
    stage.setPointerCapture(id);
    stage.dataset.dragging = "true";

    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== id) return;
      dragX.set(from.x + ((ev.clientX - from.px) / window.innerWidth) * speed);
      const tilt =
        from.y + ((ev.clientY - from.py) / window.innerHeight) * speed * 0.4;
      dragY.set(Math.max(-maxTilt * 0.3, Math.min(maxTilt, tilt)));
    };
    const end = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== id) return;
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", end);
      stage.removeEventListener("pointercancel", end);
      delete stage.dataset.dragging;
      // swing back to the nearest front-facing position
      const turn = Math.PI * 2;
      const spring = { type: "spring" as const, ...release };
      animate(dragX, Math.round(dragX.get() / turn) * turn, spring);
      animate(dragY, 0, spring);
      animate(hint, 0, { duration: 0.6 });
    };
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
  }

  const is3D = view === "film" || view === "compact";
  const canvas = is3D && start && (
    <div
      className={`h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <HeroCanvas
        key={view}
        progress={progress}
        drag={drag}
        active={active}
        compact={view === "compact"}
        onReady={() => setReady(true)}
        onFail={() => setFailed(true)}
      />
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section
        id="home"
        ref={section}
        data-view={view}
        data-mode={view === "fallback" ? "static" : "film"}
        className="hero-film relative isolate scroll-mt-24"
      >
        <div
          onPointerDown={view === "film" ? onDragStart : undefined}
          className="hero-stage relative flex items-center overflow-x-clip pb-14 pt-24 lg:pb-10"
        >
          {/* ---------- Background ---------- */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-30
            bg-[radial-gradient(ellipse_80%_60%_at_15%_0%,var(--hero-glow),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20
            opacity-[0.04] dark:opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(var(--foreground) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 80%)",
            }}
          />

          {/* ---------- 3D, behind all text ---------- */}
          {view === "film" && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{ opacity: sceneOpacity }}
            >
              {canvas}
              {/* faint vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(0_0_0/0.35))] opacity-10 dark:opacity-100" />
              {/* melts the scene into the next section */}
              <motion.div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--background)] to-transparent"
                style={{ opacity: floor }}
              />
            </motion.div>
          )}

          <div
            className="hero-grid container-width relative mx-auto grid w-full min-w-0
            items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
          >
            {/* ---------- Copy ---------- */}
            <motion.div
              data-copy
              style={{ ...copy, y: copyY }}
              className="min-w-0"
            >
              <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {/* Status pill */}
                <motion.div variants={item}>
                  <span
                    className="inline-flex max-w-full items-center gap-2 rounded-full
                  border border-emerald-500/25 bg-emerald-500/[0.07] py-1.5 pl-2.5 pr-3.5
                  text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="truncate">{profile.status}</span>
                  </span>
                </motion.div>

                {/* Name line */}
                <motion.div
                  variants={item}
                  className="mt-[calc(2rem*var(--gap))] flex items-center gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full
                  bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold
                  text-white ring-4 ring-violet-500/10"
                  >
                    {profile.initials}
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {profile.name}
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      {profile.role}
                    </p>
                  </div>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  variants={item}
                  className="hero-headline mt-[calc(1.5rem*var(--gap))] max-w-[17ch]
                font-bold leading-[1.08] tracking-[-0.035em] text-[var(--foreground)]"
                >
                  <span className="sr-only">{profile.name}, </span>I build web
                  products that are{" "}
                  <span className="relative whitespace-nowrap">
                    <span
                      className="bg-gradient-to-r from-violet-500 to-indigo-500
                    bg-clip-text text-transparent"
                    >
                      fast & reliable
                    </span>
                    <motion.svg
                      aria-hidden="true"
                      viewBox="0 0 220 12"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 h-2.5 w-full text-violet-500/60"
                    >
                      <motion.path
                        d="M2 8 C 60 2, 160 2, 218 7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          delay: 0.9,
                          duration: 0.8,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.svg>
                  </span>
                  .
                </motion.h1>

                {/* Supporting copy */}
                <motion.p
                  variants={item}
                  className="hero-text mt-[calc(1.5rem*var(--gap))] max-w-[34rem] text-[15px] leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
                >
                  Full-stack engineer working across React, Next.js and Spring
                  Boot. I take ideas from interface to API to database — and
                  care about the details that make software pleasant to use.
                </motion.p>

                {/* Meta */}
                <motion.ul
                  variants={item}
                  className="mt-[calc(1.5rem*var(--gap))] flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--muted)]"
                >
                  <li className="flex items-center gap-2">
                    <Briefcase
                      size={15}
                      aria-hidden="true"
                      className="text-violet-500"
                    />
                    <span>
                      Currently at{" "}
                      <span className="font-medium text-[var(--foreground)]">
                        {profile.company}
                      </span>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin
                      size={15}
                      aria-hidden="true"
                      className="text-violet-500"
                    />
                    {profile.location}
                  </li>
                </motion.ul>

                {/* CTAs */}
                <motion.div
                  variants={item}
                  className="mt-[calc(2.25rem*var(--gap))] flex flex-wrap items-center gap-3"
                >
                  <Magnetic strength={0.3}>
                    <motion.a
                      href="#projects"
                      whileTap={{ scale: 0.98 }}
                      className="group relative inline-flex items-center gap-2 overflow-hidden
                  rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600
                  px-5 py-3 text-sm font-semibold !text-white
                  shadow-lg shadow-violet-600/25 ring-1 ring-inset ring-white/15
                  transition-shadow hover:shadow-xl hover:shadow-violet-600/35
                  before:absolute before:inset-0 before:-translate-x-full
                  before:bg-gradient-to-r before:from-transparent before:via-white/25
                  before:to-transparent before:transition-transform before:duration-700
                  hover:before:translate-x-full
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-violet-500 focus-visible:ring-offset-2
                  focus-visible:ring-offset-[var(--background)]"
                    >
                      <span className="relative">View my work</span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="relative transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </motion.a>
                  </Magnetic>

                  <Magnetic strength={0.3}>
                    <motion.a
                      href={profile.resumeHref}
                      download
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center gap-2 rounded-xl border
                  border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm
                  font-semibold text-[var(--foreground)] transition-colors
                  hover:border-violet-500/60
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-violet-500 focus-visible:ring-offset-2
                  focus-visible:ring-offset-[var(--background)]"
                    >
                      <Download
                        size={16}
                        aria-hidden="true"
                        className="text-[var(--muted)] transition-colors group-hover:text-violet-500"
                      />
                      Résumé
                    </motion.a>
                  </Magnetic>

                  <span
                    aria-hidden="true"
                    className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block"
                  />

                  <div className="flex items-center gap-2">
                    <Magnetic strength={0.35}>
                      <SocialLink href={profile.github} label="GitHub profile">
                        <FaGithub size={18} />
                      </SocialLink>
                    </Magnetic>
                    <Magnetic strength={0.35}>
                      <SocialLink
                        href={profile.linkedin}
                        label="LinkedIn profile"
                      >
                        <FaLinkedin size={18} />
                      </SocialLink>
                    </Magnetic>
                  </div>
                </motion.div>

                {/* Stack */}
                <motion.div
                  variants={item}
                  className="hero-stack mt-[calc(2.5rem*var(--gap))]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    Daily stack
                  </p>
                  <ul className="mt-3 flex max-w-xl flex-wrap gap-2">
                    {stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--border)]
                      bg-[var(--surface)] px-2.5 py-1 font-mono text-xs
                      text-[var(--foreground)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* ---------- Phone scene / fallback ---------- */}
            {view === "compact" && (
              <div className="relative">
                <div
                  aria-hidden="true"
                  onPointerDown={onDragStart}
                  className="hero-grab -mx-4 h-[300px]"
                >
                  {canvas}
                </div>
                <FeaturedChip className="mx-auto mt-2 w-fit max-w-full" />
              </div>
            )}
            {view === "fallback" && <HeroFallback />}
          </div>

          {/* ---------- Film overlays ---------- */}
          {view === "film" && (
            <>
              <motion.ol
                style={{ opacity: captions }}
                className="container-width pointer-events-none absolute inset-x-0 top-28 mx-auto
                space-y-[clamp(0.9rem,3.4vh,1.75rem)] landscape:top-1/2 landscape:-translate-y-1/2"
              >
                {layers.map((layer, i) => (
                  <Caption
                    key={layer.id}
                    progress={progress}
                    at={FILM.timings.captions[i]}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
                      {layer.tech}
                    </p>
                    <p className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--foreground)]">
                      {layer.name}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {layer.caption}
                    </p>
                  </Caption>
                ))}
              </motion.ol>
              <motion.p
                aria-hidden="true"
                style={{ opacity: hintOpacity }}
                className="hero-hint pointer-events-none absolute bottom-12 left-[56%] hidden items-center gap-2 text-xs text-[var(--muted)] xl:flex"
              >
                <Rotate3d size={14} />
                Drag to rotate
              </motion.p>
              <motion.div
                style={chip}
                className="hero-chip absolute bottom-8 right-6 lg:right-12"
              >
                <FeaturedChip />
              </motion.div>
            </>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}

function Caption({
  progress,
  at,
  children,
}: {
  progress: MotionValue<number>;
  at: number;
  children: ReactNode;
}) {
  const reveal = useTransform(progress, (p) => ramp(p, [at, at + 0.07]));
  const y = useTransform(reveal, (v) => (1 - v) * 18);
  const fade = useFade(reveal);
  return (
    <motion.li style={{ ...fade, y }} className="max-w-[15rem] lg:max-w-xs">
      {children}
    </motion.li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-xl border
      border-[var(--border)] text-[var(--muted)] transition-all duration-300
      hover:-translate-y-0.5 hover:border-violet-500/60 hover:text-[var(--foreground)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {children}
    </a>
  );
}
