"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";

const loadMotionFeatures = () =>
  import("@/lib/motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
