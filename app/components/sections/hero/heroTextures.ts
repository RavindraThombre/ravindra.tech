import * as THREE from "three";
import { codeLines, featured, type Tone } from "./heroConfig";

/* Everything drawn onto 3D surfaces. Decorative only: real text stays HTML. */

const MONO = 'ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace';
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export type Surface = {
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
  w: number;
  h: number;
};

export function createSurface(w: number, h: number): Surface {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is not available");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { ctx, texture, w, h };
}

/** Flat slab with rounded corners, centred on the origin, facing +z. */
export function createSlab(
  w: number,
  h: number,
  depth: number,
  radius: number,
) {
  const bevel = Math.min(depth * 0.3, 0.02);
  const x = w / 2 - bevel;
  const y = h / 2 - bevel;
  const r = Math.max(radius - bevel, 0.001);
  const s = new THREE.Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(s, {
    depth: depth - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 12,
  });
  geometry.translate(0, 0, -depth / 2 + bevel);
  return geometry;
}

/** Fine horizontal streaks, used as a roughness map for brushed metal. */
export function createBrushedTexture() {
  const { ctx, texture, w, h } = createSurface(256, 256);
  ctx.fillStyle = "#b4b4b4";
  ctx.fillRect(0, 0, w, h);
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1400; i++) {
    const v = Math.round(130 + random() * 110);
    ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.fillRect(random() * w - 60, random() * h, 60 + random() * 200, 1);
  }
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Soft contact shadow, drawn once instead of re-rendering the scene per frame. */
export function createShadowTexture() {
  const { ctx, texture, w, h } = createSurface(512, 384);
  ctx.fillStyle = "#000000"; // alphaMap: black = invisible, white = solid
  ctx.fillRect(0, 0, w, h);
  // draw the shape off-canvas so that only its blurred shadow lands here
  ctx.shadowColor = "#ffffff";
  ctx.shadowOffsetX = w * 2;
  ctx.fillStyle = "#ffffff";
  for (const [blur, inset, alpha] of [
    [90, 120, 0.7],
    [34, 124, 0.6],
  ]) {
    ctx.shadowBlur = blur;
    ctx.globalAlpha = alpha;
    ctx.fillRect(inset - w * 2, inset - 10, w - inset * 2, h - inset * 2 + 20);
  }
  texture.needsUpdate = true;
  return texture;
}

/** Round falloff, used for light on the floor and haze behind the laptop. */
export function createGlowTexture() {
  const { ctx, texture, w, h } = createSurface(256, 256);
  const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  for (let i = 0; i <= 8; i++) {
    const v = Math.round(
      255 * Math.pow(Math.cos(((i / 8) * Math.PI) / 2), 2.2),
    );
    glow.addColorStop(i / 8, `rgb(${v},${v},${v})`);
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  return texture;
}

/** A glass pane with code on it, far out of focus. Blurred here, not per frame. */
export function createSoftPane(blur: number) {
  const { ctx, texture, w } = createSurface(512, 384);
  const soft = (
    x: number,
    y: number,
    bw: number,
    bh: number,
    color: string,
    spread = blur,
  ) => {
    ctx.shadowColor = color;
    ctx.shadowBlur = spread;
    ctx.shadowOffsetX = w * 2;
    ctx.fillStyle = "#000000";
    ctx.fillRect(x - w * 2, y, bw, bh);
  };
  soft(95, 85, 322, 214, "rgba(90,88,160,0.22)", 70);
  const widths = [150, 220, 180, 250, 130, 200];
  const colors = ["#a78bfa", "#38bdf8", "#34d399"];
  widths.forEach((width, i) => {
    soft(100 + (i % 3) * 18, 88 + i * 38, width * 0.4, 13, colors[i % 3]);
    soft(
      112 + (i % 3) * 18 + width * 0.4,
      88 + i * 38,
      width * 0.6,
      13,
      "rgba(160,160,190,0.7)",
    );
  });
  texture.needsUpdate = true;
  return texture;
}

/* ------------------------------------------------------------------ */
/*  Laptop screen                                                     */
/* ------------------------------------------------------------------ */

const tone: Record<Tone, string> = {
  kw: "#a78bfa",
  var: "#38bdf8",
  prop: "#f4f4f5",
  str: "#34d399",
  punc: "#a1a1aa",
  com: "#71717a",
};

export const totalChars = codeLines.reduce(
  (sum, line) => sum + line.reduce((n, token) => n + token.t.length, 0),
  0,
);

export function drawCode(
  { ctx, texture, w, h }: Surface,
  chars: number,
  caret: boolean,
) {
  ctx.fillStyle = "#0c0b14";
  ctx.fillRect(0, 0, w, h);

  // title bar
  ctx.fillStyle = "#15131f";
  ctx.fillRect(0, 0, w, 72);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(44 + i * 34, 36, 10, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#252236";
  ctx.beginPath();
  ctx.roundRect(160, 14, 178, 44, 10);
  ctx.fill();
  ctx.textBaseline = "middle";
  ctx.font = `24px ${MONO}`;
  ctx.fillStyle = "#f4f4f5";
  ctx.fillText("profile.ts", 178, 37);
  ctx.fillStyle = "#8b8b95";
  ctx.fillText("projects.ts", 366, 37);

  // code
  let left = chars;
  let caretX = 104;
  let caretY = 128;
  codeLines.forEach((line, row) => {
    const y = 128 + row * 61;
    ctx.font = `26px ${MONO}`;
    ctx.fillStyle = "#4b4960";
    ctx.textAlign = "right";
    ctx.fillText(String(row + 1), 70, y);
    ctx.textAlign = "left";
    let x = 104;
    for (const token of line) {
      if (left <= 0) break;
      const text = token.t.slice(0, left);
      left -= text.length;
      ctx.font = `${token.c === "com" ? "italic " : ""}33px ${MONO}`;
      ctx.fillStyle = tone[token.c];
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
      caretX = x;
      caretY = y;
    }
  });
  const done = chars >= totalChars;
  if (caret && !done) {
    ctx.fillStyle = "#a78bfa";
    ctx.fillRect(caretX + 4, caretY - 20, 14, 38);
  }

  // terminal
  ctx.fillStyle = "#08070e";
  ctx.fillRect(0, h - 122, w, 122);
  ctx.fillStyle = "#252236";
  ctx.fillRect(0, h - 122, w, 2);
  ctx.font = `25px ${MONO}`;
  ctx.fillStyle = "#8b5cf6";
  ctx.fillText("❯", 40, h - 84);
  ctx.fillStyle = "#a1a1aa";
  ctx.fillText("npm run ship", 72, h - 84);
  if (done) {
    const text = "✓ Ideas compiled into products";
    ctx.fillStyle = "#34d399";
    ctx.fillText(text, 40, h - 40);
    if (caret) {
      ctx.fillStyle = "#a1a1aa";
      ctx.fillRect(52 + ctx.measureText(text).width, h - 56, 12, 30);
    }
  }
  texture.needsUpdate = true;
}

/* ------------------------------------------------------------------ */
/*  Glass layers                                                      */
/* ------------------------------------------------------------------ */

export function drawLayer(
  { ctx, texture, w, h }: Surface,
  index: number,
  title: string,
  tech: string,
  accent: string,
  dark: boolean,
) {
  const ink = dark ? "#fafafa" : "#18181b";
  const soft = dark ? "rgba(255,255,255,0.5)" : "rgba(24,24,27,0.85)";
  const block = dark ? "rgba(255,255,255,0.035)" : "rgba(24,24,60,0.2)";
  const box = (
    x: number,
    y: number,
    bw: number,
    bh: number,
    color: string,
    r = 12,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, r);
    ctx.fill();
  };

  ctx.clearRect(0, 0, w, h);
  // light catching the glass, painted instead of calculated
  const sheen = ctx.createLinearGradient(0, 0, w, h);
  const shine = dark ? "170,160,255" : "255,255,255";
  sheen.addColorStop(0, `rgba(${shine},${dark ? 0.1 : 0.55})`);
  sheen.addColorStop(0.34, `rgba(${shine},${dark ? 0.02 : 0.15})`);
  sheen.addColorStop(0.35, `rgba(${shine},0)`);
  sheen.addColorStop(1, `rgba(${shine},${dark ? 0.05 : 0.2})`);
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 44);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.75;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 6, w - 12, h - 12, 42);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = ink;
  ctx.font = `700 76px ${SANS}`;
  ctx.fillText(title, 60, 122);
  ctx.fillStyle = soft;
  ctx.font = `34px ${MONO}`;
  ctx.fillText(tech, 62, 178);

  if (index === 0) {
    // interface wireframe
    box(60, 232, 420, 340, block, 20);
    box(90, 264, 250, 26, soft, 8);
    box(90, 312, 340, 16, block, 8);
    box(90, 344, 300, 16, block, 8);
    box(90, 400, 190, 62, accent, 14);
    for (let i = 0; i < 2; i++) {
      box(510, 232 + i * 178, 390, 162, block, 20);
      box(540, 262 + i * 178, 100, 100, accent, 18);
      box(668, 276 + i * 178, 190, 20, soft, 8);
      box(668, 314 + i * 178, 140, 16, block, 8);
    }
  } else if (index === 1) {
    // routes
    const rows = [
      ["GET", "/api/courses"],
      ["POST", "/api/sessions"],
      ["PUT", "/api/lessons/:id"],
    ];
    rows.forEach(([method, path], i) => {
      const y = 232 + i * 118;
      box(60, y, w - 120, 98, block, 18);
      box(84, y + 22, 122, 54, accent, 12);
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 30px ${MONO}`;
      ctx.textAlign = "center";
      ctx.fillText(method, 145, y + 59);
      ctx.textAlign = "left";
      ctx.fillStyle = ink;
      ctx.font = `32px ${MONO}`;
      ctx.fillText(path, 236, y + 60);
    });
  } else {
    // table
    box(60, 232, w - 120, 62, accent, 14);
    for (let row = 0; row < 4; row++) {
      const y = 310 + row * 66;
      box(60, y, w - 120, 54, block, 10);
      [90, 260, 590].forEach((x, i) =>
        box(x, y + 19, [90, 250, 200][i], 16, soft, 8),
      );
    }
  }
  texture.needsUpdate = true;
}

/** One stack tile: coloured dot and name on dark or light glass. */
export function drawTile(
  { ctx, texture, w, h }: Surface,
  name: string,
  accent: string,
  dark: boolean,
) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = dark ? "#14122a" : "#ffffff";
  ctx.beginPath();
  ctx.roundRect(3, 3, w - 6, h - 6, 46);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.textBaseline = "middle";
  let size = 62;
  do ctx.font = `600 ${--size}px ${SANS}`;
  while (ctx.measureText(name).width > w - 170);
  const total = 52 + ctx.measureText(name).width;
  const x = (w - total) / 2;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(x + 14, h / 2, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = dark ? "#fafafa" : "#18181b";
  ctx.fillText(name, x + 52, h / 2 + 3);
  texture.needsUpdate = true;
}

/* ------------------------------------------------------------------ */
/*  Project window                                                    */
/* ------------------------------------------------------------------ */

const BAR = 84;

export function drawWindow(
  { ctx, texture, w, h }: Surface,
  dark: boolean,
  image?: HTMLImageElement,
) {
  const paper = dark ? "#12111c" : "#ffffff";
  const bar = dark ? "#1b1928" : "#eeeef3";
  const ink = dark ? "#fafafa" : "#18181b";
  const soft = dark ? "#a1a1aa" : "#63636e";
  const line = dark ? "rgba(255,255,255,0.08)" : "rgba(24,24,60,0.08)";

  ctx.save();
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 34);
  ctx.clip();
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, w, BAR);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(48 + i * 36, BAR / 2, 11, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 260, 18, 520, 48, 24);
  ctx.fill();
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = soft;
  ctx.font = `25px ${SANS}`;
  ctx.fillText(featured.address, w / 2, BAR / 2 + 1);
  ctx.textAlign = "left";

  const bodyH = h - BAR;
  if (image) {
    // like object-fit: cover, aligned to the top
    const scale = Math.max(w / image.naturalWidth, bodyH / image.naturalHeight);
    const sw = w / scale;
    const sh = bodyH / scale;
    ctx.drawImage(
      image,
      (image.naturalWidth - sw) / 2,
      0,
      sw,
      sh,
      0,
      BAR,
      w,
      bodyH,
    );
  } else {
    const glow = ctx.createLinearGradient(0, BAR, w, h);
    glow.addColorStop(
      0,
      dark ? "rgba(139,92,246,0.34)" : "rgba(139,92,246,0.18)",
    );
    glow.addColorStop(0.6, "rgba(99,102,241,0.04)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, BAR, w, bodyH);

    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = ink;
    ctx.font = `700 112px ${SANS}`;
    ctx.fillText(featured.title, 92, 320);
    ctx.fillStyle = soft;
    ctx.font = `36px ${SANS}`;
    ctx.fillText(featured.meta, 96, 388);

    const button = ctx.createLinearGradient(96, 0, 340, 0);
    button.addColorStop(0, "#7c3aed");
    button.addColorStop(1, "#4f46e5");
    ctx.fillStyle = button;
    ctx.beginPath();
    ctx.roundRect(96, 440, 240, 74, 18);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.roundRect(140, 470, 152, 14, 7);
    ctx.fill();

    const cardW = (w - 96 * 2 - 40 * 2) / 3;
    ["#8b5cf6", "#6366f1", "#38bdf8"].forEach((color, i) => {
      const x = 96 + i * (cardW + 40);
      ctx.fillStyle = dark ? "#1b1928" : "#f6f6fa";
      ctx.beginPath();
      ctx.roundRect(x, 600, cardW, 330, 24);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x + 24, 624, cardW - 48, 170, 16);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath();
      ctx.moveTo(x + cardW / 2 - 18, 680);
      ctx.lineTo(x + cardW / 2 + 28, 709);
      ctx.lineTo(x + cardW / 2 - 18, 738);
      ctx.fill();
      ctx.fillStyle = soft;
      ctx.fillRect(x + 24, 826, cardW * 0.6, 18);
      ctx.fillStyle = line;
      ctx.fillRect(x + 24, 864, cardW * 0.78, 14);
    });
  }
  ctx.restore();
  texture.needsUpdate = true;
}
