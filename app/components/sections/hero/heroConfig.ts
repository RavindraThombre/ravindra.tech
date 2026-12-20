/**
 * Everything you are likely to edit lives here:
 *  1. CONTENT: the text and links shown in the hero
 *  2. FILM:    camera points, timings, colours and intensity of the 3D scene
 */

/* ------------------------------------------------------------------ */
/*  1. Content                                                        */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Ravindra Thombre",
  initials: "RT",
  role: "Full-Stack Software Engineer",
  company: "Juno Software Solution",
  location: "Pune, India",
  status: "Open to new opportunities",
  resumeHref: "/resume.pdf", // put your PDF in /public/resume.pdf
  github: "https://github.com/RavindraThombre",
  linkedin: "https://www.linkedin.com/in/ravindra-thombre-3823371ba/",
};

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Spring Boot",
  "PostgreSQL",
];

export const featured = {
  label: "Latest build",
  title: "eChhatra",
  meta: "e-learning platform for students and teachers",
  href: "#projects",
  image: "/projects/echhatra.webp", // 16:10 screenshot in /public/projects
  address: "echhatra.com",
};

/** One short HTML caption per 3D layer (act 2). */
export const layers = [
  {
    id: "ui",
    name: "UI",
    tech: "React / Next.js",
    caption: "The interface people use.",
  },
  {
    id: "api",
    name: "API",
    tech: "Node.js / Spring Boot",
    caption: "The logic that connects it.",
  },
  {
    id: "db",
    name: "Database",
    tech: "PostgreSQL / MySQL",
    caption: "The data behind it.",
  },
] as const;

export type Tone = "kw" | "var" | "prop" | "str" | "punc" | "com";
export type Token = { t: string; c: Tone };

export const codeLines: Token[][] = [
  [{ t: "// profile.ts", c: "com" }],
  [
    { t: "export const ", c: "kw" },
    { t: "ravindra", c: "var" },
    { t: " = {", c: "punc" },
  ],
  [
    { t: "  role", c: "prop" },
    { t: ": ", c: "punc" },
    { t: '"Full-Stack Engineer"', c: "str" },
    { t: ",", c: "punc" },
  ],
  [
    { t: "  frontend", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"React"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"Next.js"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  backend", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"Node.js"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"Spring Boot"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  data", c: "prop" },
    { t: ": [", c: "punc" },
    { t: '"PostgreSQL"', c: "str" },
    { t: ", ", c: "punc" },
    { t: '"MySQL"', c: "str" },
    { t: "],", c: "punc" },
  ],
  [
    { t: "  ships", c: "prop" },
    { t: ": ", c: "punc" },
    { t: '"UI → API → database"', c: "str" },
    { t: ",", c: "punc" },
  ],
  [
    { t: "  available", c: "prop" },
    { t: ": ", c: "punc" },
    { t: "true", c: "kw" },
    { t: ",", c: "punc" },
  ],
  [{ t: "};", c: "punc" }],
];

/* ------------------------------------------------------------------ */
/*  2. Film                                                           */
/* ------------------------------------------------------------------ */

export type Vec3 = [number, number, number];

/** [start, end] in scroll progress, 0 to 1. */
export type Range = readonly [number, number];

export type Shot = {
  /** scroll progress at which the camera reaches this point */
  at: number;
  /** angle around the laptop in degrees (0 = straight in front) */
  azimuth: number;
  /** distance from the look target */
  distance: number;
  /** camera height */
  height: number;
  /** what the camera looks at */
  look: Vec3;
  /** how far right of centre the subject sits, as a fraction of the width */
  shift: number;
};

export const FILM = {
  /** Total scroll length of the hero on desktop. */
  scrollLength: "300vh",
  /**
   * The full 3D film runs when one of these matches. Laptop browser windows
   * are often only 500 to 600 px high at 100% zoom, so wide screens need little
   * height. Phones, also in landscape, get the simple scene.
   */
  query:
    "(min-width: 960px) and (min-height: 440px), (min-width: 768px) and (min-height: 620px)",

  intro: { duration: 2.5, fromDepth: -7, fromHeight: -0.6 },
  typing: { charsPerSecond: 42, delay: 0.3 },

  timings: {
    copyOut: [0.22, 0.34] as Range,
    layersOut: [0.26, 0.5] as Range,
    captions: [0.32, 0.39, 0.46],
    captionsOut: [0.7, 0.78] as Range,
    layersIn: [0.72, 0.85] as Range,
    windowIn: [0.79, 0.89] as Range,
    chipIn: [0.86, 0.93] as Range,
    tilesOut: [0.1, 0.24] as Range,
    sceneOut: [0.9, 1] as Range,
  },

  camera: {
    fov: 32,
    damping: 1.6, // lower = heavier, slower camera
    mouse: { x: 0.6, y: 0.32 }, // how far the camera follows the cursor
    drift: 0.05,
    shots: [
      {
        at: 0,
        azimuth: -24,
        distance: 9.4,
        height: 2.1,
        look: [0, 0.72, -0.3],
        shift: 0.23,
      },
      {
        at: 0.25,
        azimuth: -18,
        distance: 8,
        height: 1.8,
        look: [0, 0.82, -0.35],
        shift: 0.245,
      },
      {
        at: 0.43,
        azimuth: -14,
        distance: 5.6,
        height: 1.6,
        look: [0, 1.15, 0],
        shift: 0.17,
      },
      {
        at: 0.6,
        azimuth: -12,
        distance: 6.9,
        height: 1.75,
        look: [0, 1.2, 0.3],
        shift: 0.15,
      },
      {
        at: 0.75,
        azimuth: 8,
        distance: 7.1,
        height: 1.9,
        look: [0, 1.2, 0.4],
        shift: 0.12,
      },
      {
        at: 0.9,
        azimuth: 23,
        distance: 5.6,
        height: 1.6,
        look: [0, 1.15, 0.7],
        shift: 0.02,
      },
      {
        at: 1,
        azimuth: 18,
        distance: 5.3,
        height: 1.45,
        look: [0, 1.12, 0.7],
        shift: 0,
      },
    ] as Shot[],
    /** Single framing for the phone version. */
    compact: {
      at: 0,
      azimuth: -24,
      distance: 7.2,
      height: 2.1,
      look: [0, 0.72, -0.3],
      shift: 0,
    } as Shot,
  },

  /** Smoothing of the scroll itself. Lower stiffness = heavier. */
  scroll: { stiffness: 45, damping: 20, mass: 0.8 },

  /** Plays by itself, without scrolling or a cursor. */
  auto: {
    turn: { angle: 0.24, speed: 0.36 }, // slow turn left and right, in radians
    float: 0.045, // how far it hovers up and down
    light: 0.5, // speed of the light that sweeps over the metal
    screen: { code: 9, project: 5.5, fade: 0.45 }, // seconds per screen
  },

  /** The stack tiles that circle the laptop. */
  orbit: {
    size: [0.78, 0.27] as [number, number],
    center: [0, 1.08, -0.05] as Vec3,
    radius: [2.2, 2.85] as [number, number],
    tilt: 1.16,
    speed: 0.3,
    accents: ["#38bdf8", "#8b5cf6", "#6366f1", "#34d399", "#22c55e", "#60a5fa"],
  },

  /** Moving the laptop with the cursor. */
  turn: {
    follow: { x: 0.12, y: 0.26 }, // radians the laptop leans toward the cursor
    followDamping: 2.2,
    drag: 4.2, // radians for a drag across the whole screen
    maxTilt: 0.4,
    dragDamping: 9,
    release: { stiffness: 14, damping: 9, mass: 1.2 }, // spring back to the front
  },

  /** Where each glass layer floats once the screen has come apart. */
  layers: {
    size: [1.8, 1.125] as [number, number],
    positions: [
      [-1.02, 0.82, 1.95],
      [0.0, 1.22, 0.65],
      [1.05, 1.66, -0.7],
    ] as Vec3[],
    pulsesPerLink: 9,
    pulseSpeed: 0.34,
  },
  window: {
    size: [2.9, 1.95] as [number, number],
    position: [0, 1.15, 0.8] as Vec3,
  },

  colors: {
    violet: "#8b5cf6",
    indigo: "#6366f1",
    sky: "#38bdf8",
    emerald: "#34d399",
  },

  look: {
    dark: {
      metal: "#9a9ca8",
      keys: "#101117",
      glass: "#15132a",
      glassOpacity: 0.88,
      key: 1.9,
      rim: 26,
      rimCool: 12,
      sweep: 5,
      strip: 9,
      haze: 0.5,
      screenGlow: 1.5,
      ambient: 0.25,
      studio: 1.7,
      shadow: 0.9,
      shadowColor: "#000000",
    },
    light: {
      metal: "#c3c5ce",
      keys: "#23242c",
      glass: "#eceaf7",
      glassOpacity: 0.9,
      key: 1.6,
      rim: 9,
      rimCool: 5,
      sweep: 2.5,
      strip: 5,
      haze: 0.2,
      screenGlow: 1.4,
      ambient: 0.5,
      studio: 1.3,
      shadow: 0.5,
      shadowColor: "#2b2740",
    },
  },

  /**
   * Cost control. The scene is drawn once per frame with no full-screen
   * effects; blur and glow are painted into textures instead.
   */
  quality: {
    maxPixels: 2_100_000, // about Full HD
    maxRatio: 1.5,
    steps: [1, 0.82, 0.68], // used one after another on slow devices
  },
};

export type Look = (typeof FILM.look)["dark"];

/** Values shared between 3D components every frame, without React state. */
export type FilmState = {
  /** 0 to 1 while the laptop floats in and opens */
  intro: number;
  /** current camera angle in radians */
  azimuth: number;
};

/* ---------- small maths helpers ---------- */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 0 before the range, 1 after it, eased in between. */
export function ramp(p: number, [from, to]: Range) {
  const t = clamp01((p - from) / (to - from));
  return t * t * t * (t * (t * 6 - 15) + 10);
}
