export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_SNAPPY = [0.2, 0, 0, 1] as const;

export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 500,
  damping: 38,
  mass: 0.8,
};

export const SPRING_POP = {
  type: "spring" as const,
  stiffness: 520,
  damping: 24,
};

export const SPRING_DOCK = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.9,
};

export const NUMBER_FLOW_TIMING = {
  transformTiming: {
    duration: 420,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  spinTiming: {
    duration: 420,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  opacityTiming: {
    duration: 220,
    easing: "ease-out",
  },
} as const;
