"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { FILM, lerp, ramp, type Look } from "./heroConfig";
import { createGlowTexture, createSoftPane } from "./heroTextures";

/** Distance of the foreground panes from the lens. */
const NEAR = 3;

/**
 * Depth for the shot: haze, light strips and panes far behind the laptop, and
 * out-of-focus panes that slide past just in front of the lens.
 */
export default function Atmosphere({
  progress,
  look,
  compact,
}: {
  progress: MotionValue<number>;
  look: Look;
  compact: boolean;
}) {
  const lens = useRef<THREE.Group>(null);
  const first =
    useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>>(null);
  const second =
    useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>>(null);

  const textures = useMemo(
    () => ({
      glow: createGlowTexture(),
      far: createSoftPane(9),
      near: createSoftPane(20),
    }),
    [],
  );
  useEffect(
    () => () => {
      textures.glow.dispose();
      textures.far.dispose();
      textures.near.dispose();
    },
    [textures],
  );

  useFrame(({ camera, clock }) => {
    if (compact || !(camera instanceof THREE.PerspectiveCamera)) return;
    if (!lens.current || !first.current || !second.current) return;
    const p = progress.get();
    const t = clock.elapsedTime;
    lens.current.position.copy(camera.position);
    lens.current.quaternion.copy(camera.quaternion);

    // size of the frame at that distance, including the lens shift
    const h = 2 * NEAR * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const w = h * camera.aspect;
    const { view } = camera;
    const cx = view ? (view.offsetX / view.fullWidth) * w : 0;
    const cy = view ? (-view.offsetY / view.fullHeight) * h : 0;

    // 1: lower right corner, sweeps out to the right as the camera pushes in
    const leave = ramp(p, [0.08, 0.36]);
    first.current.position.set(
      cx + w * lerp(0.5, 0.95, leave),
      cy + h * (-0.46 + Math.sin(t * 0.35) * 0.012),
      -NEAR,
    );
    first.current.material.opacity = look.haze * 1.1 * (1 - leave);
    first.current.visible = leave < 1;

    // 2: crosses the lower left edge while the camera orbits
    const enter = ramp(p, [0.5, 0.64]);
    const pass = ramp(p, [0.7, 0.88]);
    second.current.position.set(
      cx + w * lerp(lerp(-0.85, -0.48, enter), -0.95, pass),
      cy + h * (-0.5 + Math.cos(t * 0.3) * 0.012),
      -NEAR,
    );
    second.current.material.opacity = look.haze * enter * (1 - pass);
    second.current.visible = enter > 0 && pass < 1;
  });

  const { violet, indigo, sky } = FILM.colors;
  return (
    <>
      {/* haze behind the laptop, so its edges separate from the background */}
      <mesh position={[0.9, 1.4, -4.6]} rotation-y={-0.35}>
        <planeGeometry args={[11, 7.5]} />
        <meshBasicMaterial
          color={indigo}
          alphaMap={textures.glow}
          transparent
          opacity={look.haze * 0.3}
          depthWrite={false}
        />
      </mesh>
      {/* tall studio lights, far away and soft */}
      {[
        { x: -1.6, z: -8, color: indigo, o: 0.22 },
        { x: 4.4, z: -6.4, color: violet, o: 0.8 },
        { x: 6.6, z: -9.5, color: sky, o: 0.3 },
      ].map(({ x, z, color, o }) => (
        <mesh key={x} position={[x, 2, z]} rotation-y={-0.35}>
          <planeGeometry args={[0.9, 8]} />
          <meshBasicMaterial
            color={color}
            alphaMap={textures.glow}
            transparent
            opacity={look.haze * o}
            depthWrite={false}
          />
        </mesh>
      ))}
      {/* the rest of the workspace, out of focus */}
      <mesh position={[3.5, 2.1, -3.6]} rotation-y={-0.55}>
        <planeGeometry args={[2.9, 2.1]} />
        <meshBasicMaterial
          map={textures.far}
          transparent
          opacity={look.haze * 0.6}
          depthWrite={false}
        />
      </mesh>

      {!compact && (
        <group ref={lens}>
          <mesh ref={first} renderOrder={10} rotation-z={0.12}>
            <planeGeometry args={[1.5, 1.1]} />
            <meshBasicMaterial
              map={textures.near}
              transparent
              opacity={0}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>
          <mesh ref={second} renderOrder={10} rotation-z={-0.14}>
            <planeGeometry args={[1.6, 1.2]} />
            <meshBasicMaterial
              map={textures.near}
              transparent
              opacity={0}
              depthWrite={false}
              depthTest={false}
            />
          </mesh>
        </group>
      )}
    </>
  );
}
