"use client";
import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={false}
      whileInView={reduce ? {} : { opacity: [0.35, 1], y: [14, 0] }}
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      transition={{ ease: "easeOut", duration: 0.42, delay }}
    >
      {children}
    </m.div>
  );
}
