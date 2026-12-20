"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import {
  FILM,
  featured,
  layers,
  lerp,
  ramp,
  type FilmState,
  type Look,
} from "./heroConfig";
import {
  createSlab,
  createSurface,
  drawLayer,
  drawWindow,
} from "./heroTextures";
import { LID_TILT, SCREEN_CENTER, SCREEN_WIDTH } from "./Laptop";

const [PANEL_W, PANEL_H] = FILM.layers.size;
const [WINDOW_W, WINDOW_H] = FILM.window.size;
const ACCENTS = [FILM.colors.violet, FILM.colors.indigo, FILM.colors.sky];
const LINKS = layers.length - 1;
const LANES: [number, number][] = [
  [-0.42, 0.3],
  [0.05, -0.05],
  [0.5, -0.36],
];
const WIRES = LINKS * LANES.length;
const PULSES = LINKS * FILM.layers.pulsesPerLink;
const UP = new THREE.Vector3(0, 1, 0);

export default function StackLayers({
  progress,
  filmRef,
  look,
  dark,
}: {
  progress: MotionValue<number>;
  filmRef: RefObject<FilmState>;
  look: Look;
  dark: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const panels = useRef<(THREE.Group | null)[]>([]);
  const glass = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const faces = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const wires = useRef<THREE.InstancedMesh>(null);
  const wireMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const halos = useRef<THREE.InstancedMesh>(null);
  const browser = useRef<THREE.Group>(null);
  const browserFace = useRef<THREE.MeshBasicMaterial>(null);
  const browserBody = useRef<THREE.MeshStandardMaterial>(null);

  // Scratch objects, reused every frame.
  const tmp = useRef({
    a: new THREE.Vector3(),
    b: new THREE.Vector3(),
    c: new THREE.Vector3(),
    q: new THREE.Quaternion(),
    s: new THREE.Vector3(),
    m: new THREE.Matrix4(),
  });

  const geometry = useMemo(
    () => ({
      panel: createSlab(PANEL_W, PANEL_H, 0.05, 0.09),
      window: createSlab(WINDOW_W, WINDOW_H, 0.06, 0.07),
    }),
    [],
  );
  useEffect(
    () => () => {
      geometry.panel.dispose();
      geometry.window.dispose();
    },
    [geometry],
  );

  const surfaces = useMemo(
    () =>
      layers.map((layer, i) => {
        const surface = createSurface(960, 600);
        drawLayer(surface, i, layer.name, layer.tech, ACCENTS[i], dark);
        return surface;
      }),
    [dark],
  );
  useEffect(
    () => () => surfaces.forEach((s) => s.texture.dispose()),
    [surfaces],
  );

  const project = useMemo(() => {
    const surface = createSurface(1500, 1008);
    drawWindow(surface, dark);
    return surface;
  }, [dark]);

  // Swap the drawn fallback for the real screenshot once it has loaded.
  useEffect(() => {
    const image = new Image();
    image.onload = () => drawWindow(project, dark, image);
    image.src = featured.image;
    return () => {
      image.onload = null;
      project.texture.dispose();
    };
  }, [project, dark]);

  useFrame(({ clock }) => {
    const p = progress.get();
    const time = clock.elapsedTime;
    const { layersOut, layersIn, windowIn } = FILM.timings;
    const visible = p > layersOut[0];
    if (root.current) root.current.visible = visible;
    if (!visible) return;

    const { a, b, c, q, s, m } = tmp.current;
    const join = ramp(p, layersIn);
    const show = ramp(p, windowIn);
    const span = layersOut[1] - layersOut[0];

    /* panels: screen -> floating stack -> project window */
    for (let i = 0; i < layers.length; i++) {
      const panel = panels.current[i];
      if (!panel) continue;
      const start = layersOut[0] + i * span * 0.16;
      const out = ramp(p, [start, start + span * 0.68]);
      const [x, y, z] = FILM.layers.positions[i];
      const hover = Math.sin(time * 0.8 + i * 1.7) * 0.03 * out;
      panel.position.set(
        lerp(lerp(SCREEN_CENTER[0], x, out), FILM.window.position[0], join),
        lerp(
          lerp(SCREEN_CENTER[1], y + hover, out),
          FILM.window.position[1],
          join,
        ),
        lerp(
          lerp(SCREEN_CENTER[2] + (2 - i) * 0.04, z, out),
          FILM.window.position[2] - i * 0.07 - 0.06,
          join,
        ),
      );
      panel.rotation.x = lerp(-LID_TILT, 0, out);
      panel.rotation.y = filmRef.current.azimuth * 0.75 * join;
      panel.scale.setScalar(
        lerp(
          lerp(SCREEN_WIDTH / PANEL_W, 1, out),
          (WINDOW_W / PANEL_W) * 0.96,
          join,
        ),
      );
      const alpha = ramp(p, [start, start + span * 0.3]) * (1 - show);
      panel.visible = alpha > 0.002;
      const body = glass.current[i];
      const face = faces.current[i];
      if (body) body.opacity = look.glassOpacity * alpha;
      if (face) face.opacity = alpha;
    }

    /* wires and data pulses between neighbouring panels */
    const flow =
      ramp(p, [layersOut[0] + span * 0.75, layersOut[1] + 0.03]) *
      (1 - ramp(p, [layersIn[0], layersIn[0] + 0.06]));
    if (wireMaterial.current) wireMaterial.current.opacity = 0.4 * flow;
    if (wires.current && pulses.current && halos.current) {
      wires.current.visible = pulses.current.visible = flow > 0.002;
      halos.current.visible = flow > 0.002;
      if (flow > 0.002) {
        let wire = 0;
        let pulse = 0;
        for (let link = 0; link < LINKS; link++) {
          const from = panels.current[link];
          const to = panels.current[link + 1];
          if (!from || !to) continue;
          const perLane = FILM.layers.pulsesPerLink / LANES.length;
          for (let lane = 0; lane < LANES.length; lane++) {
            const [lx, ly] = LANES[lane];
            a.copy(from.position).add(c.set(lx, ly, -0.03));
            b.copy(to.position).add(c.set(lx, ly, 0.04));
            c.subVectors(b, a);
            const length = c.length();
            q.setFromUnitVectors(UP, c.normalize());
            m.compose(
              c.addVectors(a, b).multiplyScalar(0.5),
              q,
              s.set(1, length, 1),
            );
            wires.current.setMatrixAt(wire++, m);
            for (let k = 0; k < perLane; k++) {
              // the middle lane travels back, like a response
              const raw =
                (time * FILM.layers.pulseSpeed +
                  k / perLane +
                  lane * 0.21 +
                  link * 0.37) %
                1;
              const t = lane === 1 ? 1 - raw : raw;
              const size = Math.sin(raw * Math.PI) * flow;
              m.compose(c.lerpVectors(a, b, t), q, s.set(size, size * 2, size));
              pulses.current.setMatrixAt(pulse, m);
              m.compose(c, q, s.setScalar(size));
              halos.current.setMatrixAt(pulse++, m);
            }
          }
        }
        wires.current.instanceMatrix.needsUpdate = true;
        pulses.current.instanceMatrix.needsUpdate = true;
        halos.current.instanceMatrix.needsUpdate = true;
      }
    }

    /* project window */
    if (browser.current) {
      browser.current.visible = show > 0.002;
      browser.current.rotation.y = filmRef.current.azimuth * 0.75;
      browser.current.position.y =
        FILM.window.position[1] + Math.sin(time * 0.7) * 0.02;
      browser.current.scale.setScalar(lerp(0.94, 1, show));
    }
    if (browserFace.current) browserFace.current.opacity = show;
    if (browserBody.current) browserBody.current.opacity = show;
  });

  return (
    <group ref={root} visible={false}>
      {layers.map((layer, i) => (
        <group
          key={layer.id}
          ref={(node) => {
            panels.current[i] = node;
          }}
        >
          <mesh geometry={geometry.panel}>
            <meshBasicMaterial
              ref={(node) => {
                glass.current[i] = node;
              }}
              color={look.glass}
              transparent
              opacity={0}
            />
          </mesh>
          <mesh position-z={0.028}>
            <planeGeometry args={[PANEL_W, PANEL_H]} />
            <meshBasicMaterial
              ref={(node) => {
                faces.current[i] = node;
              }}
              map={surfaces[i].texture}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      <instancedMesh
        ref={wires}
        args={[undefined, undefined, WIRES]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.004, 0.004, 1, 6]} />
        <meshBasicMaterial
          ref={wireMaterial}
          color={FILM.colors.violet}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </instancedMesh>
      <instancedMesh
        ref={pulses}
        args={[undefined, undefined, PULSES]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.013, 12, 12]} />
        <meshBasicMaterial color={dark ? "#efe7ff" : "#6d28d9"} />
      </instancedMesh>
      {/* soft glow around every pulse */}
      <instancedMesh
        ref={halos}
        args={[undefined, undefined, PULSES]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshBasicMaterial
          color={FILM.colors.violet}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </instancedMesh>

      <group ref={browser} position={FILM.window.position} visible={false}>
        <mesh geometry={geometry.window}>
          <meshStandardMaterial
            ref={browserBody}
            color={look.metal}
            metalness={0.7}
            roughness={0.35}
            transparent
            opacity={0}
          />
        </mesh>
        <mesh position-z={0.034}>
          <planeGeometry args={[WINDOW_W - 0.02, WINDOW_H - 0.02]} />
          <meshBasicMaterial
            ref={browserFace}
            map={project.texture}
            transparent
            opacity={0}
          />
        </mesh>
      </group>
    </group>
  );
}
