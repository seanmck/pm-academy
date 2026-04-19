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

  fontSerif: "'Lora', serif",
  fontSans: "'DM Sans', sans-serif",
} as const;

export const MODULE_COLORS = [
  "#C4816E", // Module 1: Muted terracotta
  "#7B7F8E", // Module 2: Muted slate
  "#8DAF96", // Module 3: Muted sage
  "#C4A860", // Module 4: Muted ochre
  "#8295AD", // Module 5: Muted steel blue
];

export function getModuleColor(index: number): string {
  return MODULE_COLORS[index % MODULE_COLORS.length];
}
