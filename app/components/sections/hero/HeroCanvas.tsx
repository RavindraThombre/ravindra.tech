"use client";

import {
  Component,
  useMemo,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  PerformanceMonitor,
} from "@react-three/drei";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  ToneMapping,
} from "@react-three/postprocessing";
import {
  BlendFunction,
  Effect,
  ToneMappingMode,
  type DepthOfFieldEffect,
} from "postprocessing";
import { useMotionValue, type MotionValue } from "framer-motion";
import * as THREE from "three";
import Atmosphere from "./Atmosphere";
import CameraRig from "./CameraRig";
import Laptop from "./Laptop";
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

/* ------------------------------------------------------------------ */
/*  Scene parts                                                       */
/* ------------------------------------------------------------------ */

function Studio({ look, dark }: { look: Look; dark: boolean }) {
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
      {/* second, cooler rim from the other side */}
      <spotLight
        position={[-4.6, 3.2, -4.4]}
        angle={0.7}
        penumbra={1}
        decay={0.6}
        intensity={look.rimCool}
        color={sky}
      />
      <pointLight
        position={[-4.5, 1.2, 2.5]}
        decay={1}
        intensity={look.fill}
        color={indigo}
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

/**
 * Restores the scene's own transparency. Depth of field and bloom both write an
 * opaque alpha, which would cover the page background with a black box.
 */
class KeepAlphaEffect extends Effect {
  constructor() {
    super(
      "KeepAlphaEffect",
      `void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        outputColor = vec4(inputColor.rgb, texture2D(inputBuffer, uv).a);
      }`,
      { blendFunction: BlendFunction.SRC },
    );
  }
}

function Effects({
  filmRef,
  look,
  blur,
}: {
  filmRef: RefObject<FilmState>;
  look: Look;
  blur: boolean;
}) {
  const lens = useRef<DepthOfFieldEffect>(null);
  const keepAlpha = useMemo(() => new KeepAlphaEffect(), []);
  useEffect(() => () => keepAlpha.dispose(), [keepAlpha]);
  useFrame(() => {
    lens.current?.target?.set(...filmRef.current.focus);
  });
  return (
    <EffectComposer key={blur ? "blur" : "sharp"} multisampling={4}>
      <>
        {blur && (
          <DepthOfField
            ref={lens}
            target={[0, 1, 0]}
            worldFocusRange={FILM.post.focusRange}
            bokehScale={FILM.post.bokeh}
            resolutionScale={0.5}
          />
        )}
        <Bloom
          mipmapBlur
          intensity={look.bloom}
          luminanceThreshold={1}
          luminanceSmoothing={0.15}
          radius={0.6}
        />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <primitive object={keepAlpha} dispose={null} />
      </>
    </EffectComposer>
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
  /** phone version: laptop only, no post-processing */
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
  const filmRef = useRef<FilmState>({ intro: 0, azimuth: 0, focus: [0, 1, 0] });

  // Lens blur is dark-theme only: on a white page it leaves a pale outline.
  // 0 = full quality, 1 = no depth of field, 2 = no post-processing.
  // Only ever steps down, and only when the device cannot keep up.
  const [tier, setTier] = useState(0);
  const dpr: [number, number] =
    tier === 0 ? FILM.dpr : [1, tier === 1 ? 1.25 : 1];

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
          onDecline={() => setTier((t) => Math.min(2, t + 1))}
        >
          <CameraRig progress={progress} filmRef={filmRef} compact={compact} />
          <Studio look={look} dark={dark} />
          <Atmosphere progress={progress} look={look} compact={compact} />
          <Turntable drag={drag}>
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
          {!compact && tier < 2 && (
            <Effects filmRef={filmRef} look={look} blur={dark && tier === 0} />
          )}
          <Lifecycle onReady={onReady} onFail={onFail} />
        </PerformanceMonitor>
      </Canvas>
    </SceneBoundary>
  );
}
