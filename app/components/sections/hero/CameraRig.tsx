"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import {
  FILM,
  clamp01,
  lerp,
  ramp,
  type FilmState,
  type Shot,
} from "./heroConfig";

const { damp, degToRad } = THREE.MathUtils;

/** The opening plays once per page load, not again after a resize. */
let introPlayed = false;

function shotPosition({ azimuth, distance, height, look }: Shot) {
  const angle = degToRad(azimuth);
  return new THREE.Vector3(
    look[0] + Math.sin(angle) * distance,
    height,
    look[2] + Math.cos(angle) * distance,
  );
}

export default function CameraRig({
  progress,
  filmRef,
  compact,
}: {
  progress: MotionValue<number>;
  filmRef: RefObject<FilmState>;
  compact: boolean;
}) {
  const path = useMemo(() => {
    const { shots } = FILM.camera;
    return {
      position: new THREE.CatmullRomCurve3(
        shots.map(shotPosition),
        false,
        "centripetal",
      ),
      look: new THREE.CatmullRomCurve3(
        shots.map((shot) => new THREE.Vector3(...shot.look)),
        false,
        "catmullrom",
        0.5,
      ),
      compactPosition: shotPosition(FILM.camera.compact),
      compactLook: new THREE.Vector3(...FILM.camera.compact.look),
    };
  }, []);

  const rig = useRef({
    ready: false,
    mouse: new THREE.Vector2(),
    position: new THREE.Vector3(),
    look: new THREE.Vector3(),
    nextPosition: new THREE.Vector3(),
    nextLook: new THREE.Vector3(),
    offset: new THREE.Vector3(),
    shift: 0,
  });

  // The canvas ignores pointer events, so listen on the window.
  useEffect(() => {
    if (compact) return;
    const { mouse } = rig.current;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        (e.clientY / window.innerHeight) * 2 - 1,
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [compact]);

  useFrame(({ camera, size, clock }, rawDelta) => {
    if (
      !(camera instanceof THREE.PerspectiveCamera) ||
      !size.width ||
      !size.height
    )
      return;
    const delta = Math.min(rawDelta, 0.1); // no jump after a paused tab
    const p = compact ? 0 : clamp01(progress.get());
    const r = rig.current;
    const state = filmRef.current;

    /* opening: skip it when the page is restored further down */
    if (introPlayed || p > 0.12) state.intro = 1;
    else state.intro = Math.min(1, state.intro + delta / FILM.intro.duration);
    if (state.intro >= 1) introPlayed = true;

    /* where on the path are we? */
    const { shots, compact: single } = FILM.camera;
    let i = 0;
    while (i < shots.length - 2 && p > shots[i + 1].at) i++;
    const local = clamp01((p - shots[i].at) / (shots[i + 1].at - shots[i].at));
    const u = (i + local) / (shots.length - 1);
    if (compact) {
      r.nextPosition.copy(path.compactPosition);
      r.nextLook.copy(path.compactLook);
    } else {
      path.position.getPoint(u, r.nextPosition);
      path.look.getPoint(u, r.nextLook);
    }

    /* step back when the frame is narrow so nothing gets cropped */
    const aspect = size.width / size.height;
    const portrait = !compact && aspect < 1.15;
    const fit = portrait
      ? Math.max(1.3, 1.12 / aspect)
      : compact
        ? Math.max(1, 1.12 / aspect)
        : Math.max(1, 1.6 / aspect);
    r.offset.subVectors(r.nextPosition, r.nextLook).multiplyScalar(fit);
    r.nextPosition.addVectors(r.nextLook, r.offset);

    /* handheld drift and mouse parallax */
    const t = clock.elapsedTime;
    const { drift, mouse, damping } = FILM.camera;
    const sway = compact ? 0.35 : drift;
    r.nextPosition.x += Math.sin(t * 0.31) * sway + r.mouse.x * mouse.x;
    r.nextPosition.y +=
      Math.sin(t * 0.23 + 1) * sway * 0.6 - r.mouse.y * mouse.y;

    const shift = compact
      ? single.shift
      : lerp(shots[i].shift, shots[i + 1].shift, ramp(local, [0, 1]));

    if (!r.ready) {
      r.ready = true;
      r.position.copy(r.nextPosition);
      r.look.copy(r.nextLook);
      r.shift = shift;
    }
    r.position.set(
      damp(r.position.x, r.nextPosition.x, damping, delta),
      damp(r.position.y, r.nextPosition.y, damping, delta),
      damp(r.position.z, r.nextPosition.z, damping, delta),
    );
    r.look.set(
      damp(r.look.x, r.nextLook.x, damping, delta),
      damp(r.look.y, r.nextLook.y, damping, delta),
      damp(r.look.z, r.nextLook.z, damping, delta),
    );
    r.shift = damp(r.shift, shift, damping, delta);

    camera.position.copy(r.position);
    camera.lookAt(r.look);

    /* lens shift: moves the subject aside without distorting it */
    const down = portrait ? 0.27 * (1 - ramp(p, [0.76, 0.92])) : 0;
    camera.setViewOffset(
      size.width,
      size.height,
      portrait ? 0 : -r.shift * size.width,
      -down * size.height,
      size.width,
      size.height,
    );

    state.azimuth = Math.atan2(
      r.position.x - r.look.x,
      r.position.z - r.look.z,
    );
    state.focus[0] = r.look.x;
    state.focus[1] = r.look.y;
    // act 1 focuses on the laptop screen, later on the middle glass layer
    state.focus[2] = lerp(-0.9, 1.0, ramp(p, [0.28, 0.48]));
  });

  return null;
}
