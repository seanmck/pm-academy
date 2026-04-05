import { fontSerif, fontSans, fontDisplay } from "./fonts";

// Matches packages/frontend/src/theme.ts
export const T = {
  paper: "#FFFEF9",
  paperAlt: "#F9F5EC",
  paperRule: "#F0EBE3",
  marginLine: "#EBD5D0",
  ink: "#3D3530",
  inkLight: "#6B5F55",
  inkMuted: "#B8A89A",
  accent: "#D4A89A",
  accentWarm: "#C4956A",
  accentDark: "#8B6F5E",
  success: "#7A9A6E",
  successLight: "#E8F0E4",
  fontSerif,
  fontSans,
  fontDisplay,
} as const;

// UI module colors (from frontend theme)
export const MODULE_COLORS = [
  "#C4816E", // Module 1: Muted terracotta
  "#7B7F8E", // Module 2: Muted slate
  "#8DAF96", // Module 3: Muted sage
  "#C4A860", // Module 4: Muted ochre
  "#8295AD", // Module 5: Muted steel blue
];

// Diagram module colors (brighter, from diagrams/index.tsx)
export const DIAGRAM_COLORS = [
  "#E07A5F", // Module 1
  "#3D405B", // Module 2
  "#81B29A", // Module 3
  "#F2CC8F", // Module 4
  "#6A85B6", // Module 5
];

// Video timing (frames at 60fps)
export const FPS = 60;
export const SCENE_DURATIONS = {
  titleCard: 900,        // 15s
  splashPage: 840,       // 14s
  onboarding: 960,       // 16s
  dashboard: 1080,       // 18s
  lessonDeepDive: 1320,  // 22s
  caseStudy: 1020,       // 17s
  resources: 960,        // 16s
  aiCoach: 1020,         // 17s
  closing: 1560,         // 26s
} as const;

export const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);
