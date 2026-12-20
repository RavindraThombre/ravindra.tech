"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Settings                                                          */
/* ------------------------------------------------------------------ */

const SCENE = {
  depth: 0.34, // thickness of the letters
  spacing: 0.09,
  fov: 28,
  rise: [0.42, 0.97], // footer scroll progress during which the letters stand up
  overlap: 0.55, // 0 = one letter after another, 1 = all together
  lean: { x: 0.05, y: 0.22 }, // radians the word turns toward the cursor
  lift: 0.16, // how high letters rise under the cursor
  damping: 2.4, // lower = heavier
  reflection: 0.14,
  look: {
    dark: {
      metal: "#b6b8c6",
      ambient: 0.25,
      key: 1.4,
      rim: 22,
      cursor: 7,
      studio: 1.5,
      glow: 0.4,
    },
    light: {
      metal: "#b9bbc8",
      ambient: 0.5,
      key: 1.5,
      rim: 8,
      cursor: 4,
      studio: 1.2,
      glow: 0.16,
    },
  },
} as const;

const VIOLET = "#8b5cf6";
const INDIGO = "#6366f1";
const SKY = "#38bdf8";

const { damp, clamp, degToRad } = THREE.MathUtils;

export type WordDrag = { x: MotionValue<number>; y: MotionValue<number> };

/* ------------------------------------------------------------------ */
/*  Theme, read from --background so any dark-mode setup works         */
/* ------------------------------------------------------------------ */

function readIsDark() {
  const value = getComputedStyle(document.body)
    .getPropertyValue("--background")
    .trim();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx || !value)
    return document.documentElement.classList.contains("dark");
  ctx.fillStyle = "#ffffff";
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

function useIsDark() {
  const [dark, setDark] = useState(readIsDark);
  useEffect(() => {
    const update = () => setDark(readIsDark());
    const observer = new MutationObserver(update);
    const options = {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme", "data-mode"],
    };
    observer.observe(document.documentElement, options);
    observer.observe(document.body, options);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return dark;
}

/* ------------------------------------------------------------------ */
/*  Letters                                                           */
/* ------------------------------------------------------------------ */

type Point = [number, number];

function outline(points: Point[], holes: THREE.Path[] = []) {
  const shape = new THREE.Shape(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
  );
  shape.holes.push(...holes);
  return shape;
}

/**
 * Bold capitals drawn in code, one unit high, so no font file is loaded.
 * To use another word, add a shape for every new letter.
 */
const GLYPHS: Record<string, () => THREE.Shape> = {
  A: () =>
    outline(
      [
        [0, 0],
        [0.33, 1],
        [0.59, 1],
        [0.92, 0],
        [0.665, 0],
        [0.605, 0.2],
        [0.315, 0.2],
        [0.255, 0],
      ],
      [
        new THREE.Path([
          new THREE.Vector2(0.38, 0.41),
          new THREE.Vector2(0.54, 0.41),
          new THREE.Vector2(0.46, 0.69),
        ]),
      ],
    ),
  D: () => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, 1);
    shape.lineTo(0.38, 1);
    shape.absellipse(0.38, 0.5, 0.48, 0.5, Math.PI / 2, -Math.PI / 2, true);
    shape.lineTo(0, 0);
    const hole = new THREE.Path();
    hole.moveTo(0.24, 0.22);
    hole.lineTo(0.24, 0.78);
    hole.lineTo(0.37, 0.78);
    hole.absellipse(0.37, 0.5, 0.25, 0.28, Math.PI / 2, -Math.PI / 2, true);
    hole.lineTo(0.24, 0.22);
    shape.holes.push(hole);
    return shape;
  },
  I: () =>
    outline([
      [0, 0],
      [0, 1],
      [0.25, 1],
      [0.25, 0],
    ]),
  N: () =>
    outline([
      [0, 0],
      [0, 1],
      [0.25, 1],
      [0.6, 0.42],
      [0.6, 1],
      [0.84, 1],
      [0.84, 0],
      [0.59, 0],
      [0.24, 0.58],
      [0.24, 0],
    ]),
  R: () => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, 1);
    shape.lineTo(0.46, 1);
    shape.absarc(0.46, 0.69, 0.31, Math.PI / 2, -Math.PI / 3, true);
    shape.lineTo(0.85, 0);
    shape.lineTo(0.57, 0);
    shape.lineTo(0.37, 0.37);
    shape.lineTo(0.24, 0.37);
    shape.lineTo(0.24, 0);
    shape.lineTo(0, 0);
    const hole = new THREE.Path();
    hole.moveTo(0.24, 0.58);
    hole.lineTo(0.24, 0.8);
    hole.lineTo(0.45, 0.8);
    hole.absarc(0.45, 0.69, 0.11, Math.PI / 2, -Math.PI / 2, true);
    hole.lineTo(0.24, 0.58);
    shape.holes.push(hole);
    return shape;
  },
  V: () =>
    outline([
      [0, 1],
      [0.26, 1],
      [0.46, 0.33],
      [0.66, 1],
      [0.92, 1],
      [0.59, 0],
      [0.33, 0],
    ]),
};

type Letter = { geometry: THREE.ExtrudeGeometry; x: number };

/** Extrudes every letter on its own, so each one can move separately. */
function buildLetters(word: string) {
  const letters: Letter[] = [];
  let cursor = 0;
  for (const char of word) {
    const glyph = GLYPHS[char];
    if (!glyph) throw new Error(`No 3D shape for the letter "${char}"`);
    const geometry = new THREE.ExtrudeGeometry(glyph(), {
      depth: SCENE.depth,
      curveSegments: 20,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.016,
      bevelSegments: 4,
    });
    geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox!;
    const width = max.x - min.x;
    // centre on x and z, stand on y = 0
    geometry.translate(-(min.x + max.x) / 2, -min.y, -(min.z + max.z) / 2);
    letters.push({ geometry, x: cursor + width / 2 });
    cursor += width + SCENE.spacing;
  }
  const width = cursor - SCENE.spacing;
  letters.forEach((letter) => (letter.x -= width / 2));
  return { letters, width };
}

function createGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is not available");
  const glow = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 8; i++) {
    const v = Math.round(
      255 * Math.pow(Math.cos(((i / 8) * Math.PI) / 2), 2.2),
    );
    glow.addColorStop(i / 8, `rgb(${v},${v},${v})`);
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function Word({
  word,
  progress,
  drag,
  dark,
}: {
  word: string;
  progress: MotionValue<number>;
  drag: WordDrag;
  dark: boolean;
}) {
  const look = dark ? SCENE.look.dark : SCENE.look.light;
  const table = useRef<THREE.Group>(null);
  const solid = useRef<(THREE.Group | null)[]>([]);
  const mirror = useRef<(THREE.Group | null)[]>([]);
  const light = useRef<THREE.PointLight>(null);
  const pointer = useRef({ x: 0, y: 0, over: false });
  const state = useRef({
    leanX: 0,
    leanY: 0,
    turn: 0,
    tilt: 0,
    light: 0,
    lift: [] as number[],
  });

  const { letters, width } = useMemo(() => buildLetters(word), [word]);
  const glow = useMemo(() => createGlowTexture(), []);
  useEffect(
    () => () => letters.forEach((l) => l.geometry.dispose()),
    [letters],
  );
  useEffect(() => () => glow.dispose(), [glow]);

  useFrame(({ camera, size }, rawDelta) => {
    if (
      !(camera instanceof THREE.PerspectiveCamera) ||
      !table.current ||
      !size.width
    )
      return;
    const delta = Math.min(rawDelta, 0.1);
    const s = state.current;
    const { damping, lean, lift, rise, overlap } = SCENE;

    /* fit the word to the width of the page, up to the content width */
    const share = Math.min(0.9, 1120 / size.width);
    const aspect = size.width / size.height;
    const distance =
      width / share / (2 * Math.tan(degToRad(SCENE.fov / 2)) * aspect);
    // step back while the word is turned, so its near end stays in the frame
    const room = Math.abs(Math.sin(s.turn + s.leanY)) * width * 0.52;
    const p = progress.get();
    // the camera sinks to eye level while the word stands up
    camera.position.set(
      0,
      0.62 + (1 - p) * 1.1,
      distance + room + SCENE.depth / 2,
    );
    camera.lookAt(0, 0.36, 0);

    /* turn: slow toward the cursor, direct while dragging */
    const { x: mx, y: my, over } = pointer.current;
    s.leanY = damp(s.leanY, mx * lean.y, damping, delta);
    s.leanX = damp(s.leanX, my * lean.x, damping, delta);
    s.turn = damp(s.turn, drag.x.get(), 9, delta);
    s.tilt = damp(s.tilt, drag.y.get(), 9, delta);
    table.current.rotation.set(s.leanX + s.tilt, s.leanY + s.turn, 0);

    /* where the cursor is along the word */
    const reach = (mx * width) / share / 2;
    if (light.current) {
      light.current.position.x = damp(
        light.current.position.x,
        reach,
        4,
        delta,
      );
      s.light = damp(s.light, over ? 1 : 0.35, 3, delta);
      light.current.intensity = look.cursor * s.light;
    }

    /* letters stand up one after another, then rise in a wave under the cursor */
    const local = clamp((p - rise[0]) / (rise[1] - rise[0]), 0, 1);
    const n = letters.length;
    const part = 1 / (1 + (n - 1) * (1 - overlap));
    letters.forEach((letter, i) => {
      const start = i * part * (1 - overlap);
      const t = clamp((local - start) / part, 0, 1);
      const up = 1 - Math.pow(1 - t, 3);
      const near = over ? Math.exp(-Math.pow((reach - letter.x) / 0.55, 2)) : 0;
      s.lift[i] = damp(s.lift[i] ?? 0, near * up * lift, 5, delta);

      const body = solid.current[i];
      const image = mirror.current[i];
      for (const group of [body, image]) {
        if (!group) continue;
        group.position.y = s.lift[i];
        group.rotation.x = (1 - up) * -Math.PI * 0.5 - s.lift[i] * 0.9;
        group.visible = t > 0;
      }
    });
  });

  /* The canvas ignores the pointer so that links keep working; listen on the page. */
  useEffect(() => {
    const p = pointer.current;
    const area = document.querySelector("[data-footer-word]");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !area) return;
      const r = area.getBoundingClientRect();
      p.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      p.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      p.over = e.clientY > r.top && e.clientY < r.bottom;
    };
    const onLeave = () => {
      p.x = p.y = 0;
      p.over = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const row = (refs: typeof solid, reflected: boolean) =>
    letters.map((letter, i) => (
      <group
        key={i}
        position-x={letter.x}
        ref={(node) => {
          refs.current[i] = node;
        }}
      >
        <mesh geometry={letter.geometry}>
          <meshPhysicalMaterial
            color={look.metal}
            metalness={0.95}
            roughness={0.26}
            clearcoat={0.5}
            clearcoatRoughness={0.2}
            transparent={reflected}
            opacity={reflected ? SCENE.reflection : 1}
          />
        </mesh>
      </group>
    ));

  return (
    <>
      <ambientLight intensity={look.ambient} />
      <directionalLight
        position={[-3, 4, 5]}
        intensity={look.key}
        color="#fff7f0"
      />
      <spotLight
        position={[5, 2.6, -3]}
        angle={0.9}
        penumbra={1}
        decay={0.6}
        intensity={look.rim}
        color={VIOLET}
      />
      <spotLight
        position={[-5, 2.6, -3]}
        angle={0.9}
        penumbra={1}
        decay={0.6}
        intensity={look.rim * 0.6}
        color={SKY}
      />
      <pointLight
        ref={light}
        position={[0, 0.9, 1.3]}
        decay={1.6}
        distance={4}
        color={VIOLET}
        intensity={0}
      />

      <mesh position={[0, -0.012, -0.1]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[width * 1.5, 3.4]} />
        <meshBasicMaterial
          color={INDIGO}
          alphaMap={glow}
          transparent
          opacity={look.glow}
          depthWrite={false}
        />
      </mesh>

      <group ref={table}>
        {row(solid, false)}
        {/* the same letters upside down: a reflection in the floor */}
        <group scale-y={-1} position-y={-0.015}>
          {row(mirror, true)}
        </group>
      </group>

      {/* drawn softboxes for the metal to reflect, no HDRI download */}
      <Environment key={dark ? "dark" : "light"} resolution={256} frames={1}>
        {!dark && <color attach="background" args={["#a9abb9"]} />}
        {/* wide, dim panel in front: keeps every letter readable */}
        <Lightformer
          form="rect"
          intensity={0.34 * look.studio}
          color="#cfd0ff"
          position={[0, 1, 9]}
          target={[0, 0.4, 0]}
          scale={[26, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6 * look.studio}
          position={[-1, 5, 2]}
          rotation-x={-Math.PI / 2}
          scale={[9, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2 * look.studio}
          position={[-6, 1, 2]}
          target={[0, 0.4, 0]}
          scale={[1.2, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1 * look.studio}
          position={[2.5, 1.2, 7]}
          target={[0, 0.4, 0]}
          scale={[0.8, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={6}
          color={VIOLET}
          position={[5, 1.6, -3]}
          target={[0, 0.4, 0]}
          scale={[0.8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4}
          color={SKY}
          position={[-5, 1.6, -3]}
          target={[0, 0.4, 0]}
          scale={[0.5, 6, 1]}
        />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ */

class SceneBoundary extends Component<
  { onFail: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function FooterScene({
  word,
  progress,
  drag,
  active,
  onFail,
}: {
  word: string;
  /** 0 when the footer enters the screen, 1 at the end of the page */
  progress: MotionValue<number>;
  drag: WordDrag;
  /** false while off-screen: stops rendering completely */
  active: boolean;
  onFail: () => void;
}) {
  const dark = useIsDark();
  return (
    <SceneBoundary onFail={onFail}>
      <Canvas
        aria-hidden="true"
        style={{ pointerEvents: "none" }}
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ fov: SCENE.fov, near: 0.1, far: 40, position: [0, 1, 5] }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.NeutralToneMapping,
        }}
      >
        <Word word={word} progress={progress} drag={drag} dark={dark} />
      </Canvas>
    </SceneBoundary>
  );
}
