// Editorial Refined token system. Existing token names are kept (some with
// updated values) so that screens not yet redesigned continue to render; the
// editorial screens use the new semantic names (paperDeep, inkSoft, inkMute,
// rule, ruleHeavy, accentSoft, fontDisplay, fontMono) directly.
export const T = {
  paper: "#FBF7EE",
  paperAlt: "#F3ECDB",
  paperDeep: "#F3ECDB",
  paperRule: "#D9CDB6",
  rule: "#D9CDB6",
  ruleHeavy: "#1F1A14",
  marginLine: "#D9CDB6",

  ink: "#1F1A14",
  inkLight: "#5C4F40",
  inkSoft: "#5C4F40",
  inkMuted: "#9A8B79",
  inkMute: "#9A8B79",

  accent: "#A8412A",
  accentSoft: "#E8C9BA",
  accentDark: "#8B2E1A",
  accentWarm: "#C4956A",

  success: "#5C7A4E",
  successLight: "#E8F0E4",

  fontDisplay: "'Cormorant Garamond', 'Lora', Georgia, serif",
  fontSerif: "'Lora', Georgia, serif",
  fontMono: "'DM Mono', 'IBM Plex Mono', ui-monospace, monospace",
  fontSans: "'DM Sans', sans-serif",
} as const;

export const MODULE_COLORS = [
  "#A8412A", // Module 1: editorial red
  "#5C4F40", // Module 2: ink soft
  "#7B7F8E", // Module 3: muted slate
  "#8DAF96", // Module 4: muted sage
  "#C4956A", // Module 5: muted ochre
];

export function getModuleColor(index: number): string {
  return MODULE_COLORS[index % MODULE_COLORS.length];
}
