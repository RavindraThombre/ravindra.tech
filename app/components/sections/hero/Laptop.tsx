"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type RefObject,
} from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import {
  FILM,
  clamp01,
  featured,
  lerp,
  ramp,
  type FilmState,
  type Look,
} from "./heroConfig";
import {
  createBrushedTexture,
  createGlowTexture,
  createShadowTexture,
  createSlab,
  createSurface,
  drawCode,
  drawWindow,
  totalChars,
} from "./heroTextures";

/*
 * Proportions of a real 14-inch laptop: 31.3 x 22.1 cm, 1.5 cm thick when
 * closed, with a 16:10 screen, a deeper bottom bezel and a full six-row keyboard.
 */
const WIDTH = 3.2;
const DEPTH = 2.26;
const BASE = 0.105;
const LID = 2.2;
const LID_THICKNESS = 0.045;
const SCREEN: [number, number] = [3.07, 1.919];
const SCREEN_Y = LID - 0.065 - SCREEN[1] / 2;
const TOP = BASE / 2;
const FLOOR = -BASE / 2 - 0.045;

export const LID_TILT = 0.33;
const LID_CLOSED = Math.PI / 2 - 0.01;
const HINGE_Z = -DEPTH / 2 + 0.035;

/** Centre of the open screen in laptop space. The glass layers start here. */
export const SCREEN_CENTER: [number, number, number] = [
  0,
  TOP + 0.025 + Math.cos(LID_TILT) * SCREEN_Y,
  HINGE_Z - Math.sin(LID_TILT) * SCREEN_Y + 0.05,
];
export const SCREEN_WIDTH = SCREEN[0];

/* Key widths per row, in key units. Every row adds up to 14.5. */
const UNIT = 0.19;
const GAP = 0.022;
const ROW_UNITS = 14.5;
const one = (n: number) => Array<number>(n).fill(1);
const KEY_ROWS = [
  [1.5, ...one(13)],
  [...one(13), 1.5],
  [1.5, ...one(13)],
  [1.75, ...one(11), 1.75],
  [2.25, ...one(10), 2.25],
  [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1],
];
const KEY_COUNT = KEY_ROWS.reduce((n, row) => n + row.length, 0);
const KEYS_Z = -0.82; // centre of the back row
const KEYS_MID = KEYS_Z + ((KEY_ROWS.length - 1) * UNIT) / 2;

export default function Laptop({
  progress,
  filmRef,
  look,
}: {
  progress: MotionValue<number>;
  filmRef: RefObject<FilmState>;
  look: Look;
}) {
  const root = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const keys = useRef<THREE.InstancedMesh>(null);
  const screen = useRef<THREE.MeshBasicMaterial>(null);
  const glow = useRef<THREE.PointLight>(null);
  const shadow =
    useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>>(null);
  const pool = useRef<THREE.MeshBasicMaterial>(null);
  const typing = useRef({ time: 0, chars: -1, caret: false, project: false });
  const image = useRef<HTMLImageElement | null>(null);

  // the project screenshot, if there is one in /public
  useEffect(() => {
    const picture = new Image();
    picture.onload = () => (image.current = picture);
    picture.src = featured.image;
    return () => {
      picture.onload = null;
    };
  }, []);

  const assets = useMemo(() => {
    const brushed = createBrushedTexture();
    return {
      brushed,
      shadow: createShadowTexture(),
      code: createSurface(1280, 800),
      base: createSlab(WIDTH, DEPTH, BASE, 0.13),
      lid: createSlab(WIDTH, LID, LID_THICKNESS, 0.12),
      bezel: createSlab(WIDTH - 0.035, LID - 0.035, 0.004, 0.105),
      glow: createGlowTexture(),
    };
  }, []);

  useEffect(
    () => () => {
      assets.brushed.dispose();
      assets.shadow.dispose();
      assets.code.texture.dispose();
      assets.base.dispose();
      assets.lid.dispose();
      assets.bezel.dispose();
      assets.glow.dispose();
    },
    [assets],
  );

  // One draw call for the whole keyboard.
  useLayoutEffect(() => {
    const mesh = keys.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    let n = 0;
    KEY_ROWS.forEach((row, r) => {
      let x = (-ROW_UNITS * UNIT) / 2;
      for (const units of row) {
        const width = units * UNIT;
        m.makeScale(width - GAP, 1, UNIT - GAP).setPosition(
          x + width / 2,
          TOP + 0.005,
          KEYS_Z + r * UNIT,
        );
        mesh.setMatrixAt(n++, m);
        x += width;
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    const { intro } = filmRef.current;
    const p = progress.get();
    const time = clock.elapsedTime;

    // float in from depth, then hover gently
    const arrive = 1 - Math.pow(1 - intro, 4);
    const away = ramp(p, FILM.timings.layersIn);
    if (root.current) {
      root.current.position.set(
        0,
        lerp(FILM.intro.fromHeight, 0, arrive) +
          (1 + Math.sin(time * 0.8)) * FILM.auto.float * arrive -
          away * 0.55,
        lerp(FILM.intro.fromDepth, 0, arrive) - away * 0.9,
      );
      const calm = 1 - ramp(p, [0.08, 0.26]); // hands over to the scroll film
      root.current.rotation.y =
        lerp(-0.7, 0, arrive) +
        Math.sin(time * FILM.auto.turn.speed) *
          FILM.auto.turn.angle *
          arrive *
          calm;
      root.current.rotation.x = lerp(0.18, 0, arrive);
    }

    // the shadow stays on the floor, and fades as the laptop drops away
    if (shadow.current && root.current) {
      shadow.current.position.z = root.current.position.z;
      if (pool.current) pool.current.opacity = look.haze * 0.28 * arrive;
      shadow.current.material.opacity = look.shadow * arrive * (1 - away);
    }

    // open the lid between 30% and 90% of the intro
    const open = ramp(intro, [0.3, 0.92]);
    if (lid.current) lid.current.rotation.x = lerp(LID_CLOSED, -LID_TILT, open);

    // the screen powers on once the lid is half open, and dims as it comes apart
    const power = ramp(intro, [0.55, 0.95]);
    const apart = ramp(p, FILM.timings.layersOut);
    if (glow.current)
      glow.current.intensity = look.screenGlow * power * lerp(1, 0.55, apart);

    // The screen plays in a loop: code types itself, then the project appears.
    if (power > 0.9) typing.current.time += delta;
    const { code, project, fade } = FILM.auto.screen;
    const t = typing.current.time % (code + project);
    const onProject = t >= code && p < 0.2;
    // dip to black around each change, except for the very first start
    const edge = Math.min(
      Math.abs(t - code),
      code + project - t,
      typing.current.time > code ? t : fade,
    );
    const dip = p < 0.2 ? clamp01(edge / fade) : 1;
    screen.current?.color.setScalar(power * dip * lerp(1, 0.16, apart));

    if (apart >= 1) return;
    if (onProject) {
      if (!typing.current.project) {
        typing.current.project = true;
        const { ctx, texture, w, h } = assets.code;
        const scale = w / 1500;
        ctx.save();
        ctx.scale(scale, scale);
        drawWindow(
          { ctx, texture, w: 1500, h: h / scale },
          look === FILM.look.dark,
          image.current ?? undefined,
        );
        ctx.restore();
      }
      return;
    }
    const typed =
      Math.max(0, t - FILM.typing.delay) * FILM.typing.charsPerSecond;
    const chars =
      p < 0.2
        ? Math.round(clamp01(typed / totalChars) * totalChars)
        : totalChars;
    const caret = chars < totalChars || Math.floor(t * 1.8) % 2 === 0;
    const last = typing.current;
    if (last.project || chars !== last.chars || caret !== last.caret) {
      last.project = false;
      last.chars = chars;
      last.caret = caret;
      drawCode(assets.code, chars, caret);
    }
  });

  const metal = (
    <meshStandardMaterial
      color={look.metal}
      metalness={0.92}
      roughness={0.5}
      roughnessMap={assets.brushed}
      envMapIntensity={1.1}
    />
  );

  return (
    <>
      {/* pool of light, then the contact shadow, both lying on the floor */}
      <mesh position={[0, FLOOR - 0.006, 0.2]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[10, 7]} />
        <meshBasicMaterial
          ref={pool}
          color={FILM.colors.indigo}
          alphaMap={assets.glow}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={shadow} position-y={FLOOR} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[6, 4.6]} />
        <meshBasicMaterial
          color={look.shadowColor}
          alphaMap={assets.shadow}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <group
        ref={root}
        position={[0, FILM.intro.fromHeight, FILM.intro.fromDepth]}
      >
        {/* Base */}
        <mesh geometry={assets.base} rotation-x={-Math.PI / 2}>
          {metal}
        </mesh>
        {/* keyboard well and keys */}
        <mesh position={[0, TOP + 0.001, KEYS_MID]} rotation-x={-Math.PI / 2}>
          <planeGeometry
            args={[ROW_UNITS * UNIT + 0.03, KEY_ROWS.length * UNIT + 0.03]}
          />
          <meshStandardMaterial color="#08080c" roughness={0.9} />
        </mesh>
        <instancedMesh ref={keys} args={[undefined, undefined, KEY_COUNT]}>
          <boxGeometry args={[1, 0.012, 1]} />
          <meshStandardMaterial
            color={look.keys}
            roughness={0.5}
            metalness={0.1}
          />
        </instancedMesh>
        {/* trackpad, with the hairline gap around it */}
        <mesh position={[0, TOP + 0.001, 0.715]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[1.36, 0.74]} />
          <meshStandardMaterial color="#1b1c22" roughness={0.8} />
        </mesh>
        <mesh position={[0, TOP + 0.002, 0.715]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[1.345, 0.725]} />
          <meshStandardMaterial
            color={look.metal}
            metalness={0.85}
            roughness={0.34}
          />
        </mesh>
        {/* thumb notch on the front edge */}
        <mesh position={[0, TOP - 0.008, DEPTH / 2 - 0.006]}>
          <boxGeometry args={[0.44, 0.022, 0.02]} />
          <meshStandardMaterial
            color="#1a1b20"
            metalness={0.6}
            roughness={0.5}
          />
        </mesh>
        {/* ports on both sides */}
        {[-1, 1].map((side) =>
          [-0.78, -0.55, -0.28].map((z) => (
            <mesh
              key={`${side}${z}`}
              position={[(side * WIDTH) / 2, -0.002, z]}
            >
              <boxGeometry args={[0.006, 0.028, z === -0.28 ? 0.2 : 0.1]} />
              <meshStandardMaterial color="#050507" roughness={0.6} />
            </mesh>
          )),
        )}
        {/* hinge */}
        <mesh position={[0, TOP + 0.004, HINGE_Z]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.026, 0.026, WIDTH * 0.8, 20]} />
          <meshStandardMaterial
            color="#15151b"
            metalness={0.8}
            roughness={0.4}
          />
        </mesh>

        {/* Lid, pivoting on the hinge */}
        <group
          ref={lid}
          position={[0, TOP + 0.025, HINGE_Z]}
          rotation-x={LID_CLOSED}
        >
          <mesh geometry={assets.lid} position-y={LID / 2}>
            {metal}
          </mesh>
          <mesh
            geometry={assets.bezel}
            position={[0, LID / 2, LID_THICKNESS / 2 + 0.001]}
          >
            <meshStandardMaterial color="#050508" roughness={0.14} />
          </mesh>
          <mesh position={[0, SCREEN_Y, LID_THICKNESS / 2 + 0.006]}>
            <planeGeometry args={SCREEN} />
            <meshBasicMaterial
              ref={screen}
              map={assets.code.texture}
              color="#000000"
            />
          </mesh>
          {/* webcam */}
          <mesh position={[0, LID - 0.037, LID_THICKNESS / 2 + 0.006]}>
            <circleGeometry args={[0.011, 16]} />
            <meshStandardMaterial color="#1e2436" roughness={0.2} />
          </mesh>
          <pointLight
            ref={glow}
            position={[0, LID * 0.45, 0.75]}
            color={FILM.colors.violet}
            intensity={0}
            distance={4.5}
            decay={1.6}
          />
        </group>
      </group>
    </>
  );
}
