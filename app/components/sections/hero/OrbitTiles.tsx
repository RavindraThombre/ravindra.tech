"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { FILM, lerp, ramp, stack, type FilmState } from "./heroConfig";
import { createSlab, createSurface, drawTile } from "./heroTextures";

const [TILE_W, TILE_H] = FILM.orbit.size;

/** The daily stack as glass tiles, circling the laptop without any input. */
export default function OrbitTiles({
  progress,
  filmRef,
  dark,
}: {
  progress: MotionValue<number>;
  filmRef: RefObject<FilmState>;
  dark: boolean;
}) {
  const ring = useRef<THREE.Group>(null);
  const tiles = useRef<(THREE.Group | null)[]>([]);
  const materials = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const sides = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  const slab = useMemo(() => createSlab(TILE_W, TILE_H, 0.05, 0.075), []);
  useEffect(() => () => slab.dispose(), [slab]);

  const surfaces = useMemo(
    () =>
      stack.map((name, i) => {
        const surface = createSurface(512, Math.round((512 * TILE_H) / TILE_W));
        drawTile(
          surface,
          name,
          FILM.orbit.accents[i % FILM.orbit.accents.length],
          dark,
        );
        return surface;
      }),
    [dark],
  );
  useEffect(
    () => () => surfaces.forEach((s) => s.texture.dispose()),
    [surfaces],
  );

  useFrame(({ clock }) => {
    const { center, radius, tilt, speed } = FILM.orbit;
    const time = clock.elapsedTime;
    const leave = ramp(progress.get(), FILM.timings.tilesOut);
    const { intro, azimuth } = filmRef.current;
    const calm = 1 - ramp(progress.get(), [0.08, 0.26]);
    const turn =
      Math.sin(time * FILM.auto.turn.speed) * FILM.auto.turn.angle * calm;
    if (ring.current) ring.current.rotation.y = turn;

    for (let i = 0; i < stack.length; i++) {
      const tile = tiles.current[i];
      if (!tile) continue;
      // tiles join one after another while the lid opens
      const join = ramp(intro, [0.45 + i * 0.05, 0.72 + i * 0.05]);
      const shown = join * (1 - leave);
      tile.visible = shown > 0.002;
      if (!tile.visible) continue;

      const angle = time * speed + (i / stack.length) * Math.PI * 2;
      const wide = lerp(0.3, 1, join) + leave * 0.6;
      const front = Math.cos(angle);
      tile.position.set(
        center[0] + Math.sin(angle) * radius[0] * wide,
        // low in front of the keyboard, high behind the screen
        center[1] - front * tilt + Math.sin(time * 0.9 + i * 2) * 0.05,
        center[2] + front * radius[1] * wide,
      );
      tile.rotation.set(
        0,
        azimuth - turn + Math.sin(angle) * 0.45,
        Math.sin(time * 0.6 + i) * 0.05,
      );
      const face = materials.current[i];
      const side = sides.current[i];
      if (face) face.opacity = shown;
      if (side) side.opacity = shown * 0.9;
    }
  });

  return (
    <group ref={ring}>
      {stack.map((name, i) => (
        <group
          key={name}
          visible={false}
          ref={(node) => {
            tiles.current[i] = node;
          }}
        >
          <mesh geometry={slab}>
            <meshBasicMaterial
              ref={(node) => {
                sides.current[i] = node;
              }}
              color={FILM.orbit.accents[i % FILM.orbit.accents.length]}
              transparent
              opacity={0}
            />
          </mesh>
          <mesh position-z={0.027}>
            <planeGeometry args={[TILE_W, TILE_H]} />
            <meshBasicMaterial
              ref={(node) => {
                materials.current[i] = node;
              }}
              map={surfaces[i].texture}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
