import type { CaseStudyGate } from "@pm-academy/shared";

// Human-readable labels for each gate kind, shown in the artifact sidebar
// and the completion debrief. Keys mirror CaseStudyGate["kind"].
export const GATE_KIND_LABELS: Record<CaseStudyGate["kind"], string> = {
  "reference-class": "Reference class",
  "structured-disagreement": "Written position",
  confidence: "Confidence",
  premortem: "Premortem",
  "kill-criteria": "Kill criteria",
  "decision-memo": "Decision memo",
};
