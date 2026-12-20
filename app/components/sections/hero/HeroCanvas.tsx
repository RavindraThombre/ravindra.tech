"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  PerformanceMonitor,
} from "@react-three/drei";
import { useMotionValue, type MotionValue } from "framer-motion";
import * as THREE from "three";
import Atmosphere from "./Atmosphere";
import CameraRig from "./CameraRig";
import Laptop from "./Laptop";
import OrbitTiles from "./OrbitTiles";
import StackLayers from "./StackLayers";
import Turntable, { type Drag } from "./Turntable";
import { FILM, type FilmState, type Look } from "./heroConfig";

/* ------------------------------------------------------------------ */
/*  Theme: read from --background, so it works with a .dark class,     */
/*  data-theme or prefers-color-scheme                                 */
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

/** Sharp on small screens, but never more pixels than the budget allows. */
function usePixelRatio() {
  const read = () => {
    const area = window.innerWidth * window.innerHeight;
    const limit = Math.sqrt(FILM.quality.maxPixels / area);
    return Math.max(
      0.75,
      Math.min(window.devicePixelRatio || 1, FILM.quality.maxRatio, limit),
    );
  };
  const [ratio, setRatio] = useState(read);
  useEffect(() => {
    const update = () => setRatio(read());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return ratio;
}

/* ------------------------------------------------------------------ */
/*  Scene parts                                                       */
/* ------------------------------------------------------------------ */

function Studio({ look, dark }: { look: Look; dark: boolean }) {
  const sweep = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * FILM.auto.light;
    sweep.current?.position.set(
      Math.sin(t) * 2.6,
      1.1 + Math.sin(t * 0.7) * 0.4,
      1.9,
    );
  });
  const { violet, indigo, sky } = FILM.colors;
  return (
    <>
      <ambientLight intensity={look.ambient} />
      <directionalLight
        position={[-3, 5, 5]}
        intensity={look.key}
        color="#fff7f0"
      />
      <spotLight
        position={[4.5, 3.6, -4]}
        angle={0.7}
        penumbra={1}
        decay={0.6}
        intensity={look.rim}
        color={violet}
      />
      {/* soft light that travels across the laptop */}
      <pointLight
        ref={sweep}
        color={indigo}
        intensity={look.sweep}
        distance={5}
        decay={1.4}
      />
      {/* second, cooler rim from the other side */}
      <spotLight
        position={[-4.6, 3.2, -4.4]}
        angle={0.7}
        penumbra={1}
        decay={0.6}
        intensity={look.rimCool}
        color={sky}
      />
      {/* Reflections from drawn softboxes, so no HDRI file is downloaded */}
      <Environment key={dark ? "dark" : "light"} resolution={256} frames={1}>
        {!dark && <color attach="background" args={["#b9bac6"]} />}
        <Lightformer
          form="rect"
          intensity={1.8 * look.studio}
          position={[-2, 5, 3]}
          rotation-x={-Math.PI / 2}
          scale={[7, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1 * look.studio}
          position={[-6, 1.5, 1]}
          rotation-y={Math.PI / 2}
          scale={[4, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={look.strip}
          color={violet}
          position={[5, 2, -4]}
          target={[0, 0.6, 0]}
          scale={[0.7, 6, 1]}
        />
        {/* thin strips behind the laptop draw the bright line along its edges */}
        <Lightformer
          form="rect"
          intensity={look.strip * 0.7}
          color="#dbe7ff"
          position={[-5, 2.4, -3.6]}
          target={[0, 0.6, 0]}
          scale={[0.45, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={look.strip * 0.8}
          color="#efeaff"
          position={[0, 4.4, -4.6]}
          target={[0, 0.6, 0]}
          scale={[8, 0.35, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color={indigo}
          position={[0, 2, -7]}
          scale={[9, 1, 1]}
        />
      </Environment>
    </>
  );
}

/** Reports the first frame, and a GPU context that was lost and never returned. */
function Lifecycle({
  onReady,
  onFail,
}: {
  onReady: () => void;
  onFail: () => void;
}) {
  const canvas = useThree((state) => state.gl.domElement);
  const started = useRef(false);
  useFrame(() => {
    if (started.current) return;
    started.current = true;
    onReady();
  });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const lost = (e: Event) => {
      e.preventDefault();
      timer = setTimeout(onFail, 3000);
    };
    const restored = () => clearTimeout(timer);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      clearTimeout(timer);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [canvas, onFail]);
  return null;
}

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

/* ------------------------------------------------------------------ */

export type HeroCanvasProps = {
  progress: MotionValue<number>;
  /** rotation from dragging, in radians */
  drag: Drag;
  /** false while the hero is off-screen: stops rendering completely */
  active: boolean;
  /** phone version: laptop only */
  compact: boolean;
  onReady: () => void;
  onFail: () => void;
};

export default function HeroCanvas({
  progress: scrollProgress,
  drag,
  active,
  compact,
  onReady,
  onFail,
}: HeroCanvasProps) {
  // The phone version has no scroll film, so it always stays on the first shot.
  const still = useMotionValue(0);
  const progress = compact ? still : scrollProgress;
  const dark = useIsDark();
  const look = dark ? FILM.look.dark : FILM.look.light;
  const filmRef = useRef<FilmState>({ intro: 0, azimuth: 0 });

  // 0 = full sharpness. Each step renders fewer pixels, and it only steps down
  // when the device cannot hold a steady frame rate.
  const [tier, setTier] = useState(0);
  const dpr = usePixelRatio() * FILM.quality.steps[tier];

  return (
    <SceneBoundary onFail={onFail}>
      <Canvas
        aria-hidden="true"
        style={{ pointerEvents: "none" }}
        dpr={dpr}
        frameloop={active ? "always" : "never"}
        camera={{
          fov: FILM.camera.fov,
          near: 0.5,
          far: 40,
          position: [-3, 2, 7],
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.NeutralToneMapping,
        }}
      >
        <PerformanceMonitor
          // [lower, upper] frames per second. 30 fps is fine: some laptops
          // and phones are locked to it while saving battery.
          bounds={() => [26, 100]}
          onDecline={() =>
            setTier((t) => Math.min(FILM.quality.steps.length - 1, t + 1))
          }
        >
          <CameraRig progress={progress} filmRef={filmRef} compact={compact} />
          <Studio look={look} dark={dark} />
          <Atmosphere progress={progress} look={look} compact={compact} />
          <Turntable drag={drag}>
            <OrbitTiles progress={progress} filmRef={filmRef} dark={dark} />
            <Laptop progress={progress} filmRef={filmRef} look={look} />
            {!compact && (
              <StackLayers
                progress={progress}
                filmRef={filmRef}
                look={look}
                dark={dark}
              />
            )}
          </Turntable>
          <Lifecycle onReady={onReady} onFail={onFail} />
        </PerformanceMonitor>
      </Canvas>
    </SceneBoundary>
  );
}
