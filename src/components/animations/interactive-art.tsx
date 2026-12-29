"use client";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ReactNode, PointerEvent } from "react";
export function InteractiveArt({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 110, damping: 19 });
  const rotateY = useSpring(x, { stiffness: 110, damping: 19 });
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const bounds = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - bounds.left) / bounds.width - 0.5) * 14);
    y.set((0.5 - (e.clientY - bounds.top) / bounds.height) * 12);
  }
  return (
    <div
      className="hero-art"
      onPointerMove={tilt}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div aria-hidden="true" className="art-grid" />
      <div aria-hidden="true" className="art-guides">
        <i />
        <i />
        <i />
        <i />
      </div>
      <m.div style={{ rotateX, rotateY, transformPerspective: 950 }} className="art-object">
        {children}
      </m.div>
    </div>
  );
}
