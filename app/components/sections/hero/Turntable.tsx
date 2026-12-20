"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { FILM } from "./heroConfig";

const { damp } = THREE.MathUtils;

export type Drag = { x: MotionValue<number>; y: MotionValue<number> };

/** Turns everything inside it: leans toward the cursor, and rotates when dragged. */
export default function Turntable({
  drag,
  children,
}: {
  drag: Drag;
  children: ReactNode;
}) {
  const table = useRef<THREE.Group>(null);
  const state = useRef({ mx: 0, my: 0, leanX: 0, leanY: 0, turn: 0, tilt: 0 });

  useEffect(() => {
    const s = state.current;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.mx = (e.clientX / window.innerWidth) * 2 - 1;
      s.my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      s.mx = 0;
      s.my = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useFrame((_, rawDelta) => {
    if (!table.current) return;
    const delta = Math.min(rawDelta, 0.1);
    const s = state.current;
    const { follow, followDamping, dragDamping } = FILM.turn;
    // the lean is slow and heavy, the drag stays close to the hand
    s.leanY = damp(s.leanY, s.mx * follow.y, followDamping, delta);
    s.leanX = damp(s.leanX, s.my * follow.x, followDamping, delta);
    s.turn = damp(s.turn, drag.x.get(), dragDamping, delta);
    s.tilt = damp(s.tilt, drag.y.get(), dragDamping, delta);
    table.current.rotation.set(s.leanX + s.tilt, s.leanY + s.turn, 0);
  });

  return <group ref={table}>{children}</group>;
}
