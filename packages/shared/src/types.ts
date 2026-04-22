export type CourseDifficulty = "beginner" | "intermediate" | "advanced";

export interface Course {
  id: string;
  title: string;
  description: string;
  color: string;
  category: string;
  order: number;
  difficulty?: CourseDifficulty;
  estimatedMinutes?: number;
  tags?: string[];
  supportsTailoring?: boolean;
  modules: Module[];
  caseStudyTiers?: CaseStudyTier[];
}

export interface Resource {
  type: "book" | "article";
  title: string;
  author: string;
  description: string;
  url: string;
}

export interface Module {
  id: number;
  title: string;
  description: string;
  color: string;
  lessons: Lesson[];
  quiz?: Quiz;
  resources: Resource[];
}

export interface Lesson {
  id: string;
  moduleId: number;
  title: string;
  summary: string;
  content: string;
  exercise?: string;
  realWorldExamples?: RealWorldExample[];
}

export interface RealWorldExample {
  company: string;
  title: string;
  story: string;
  takeaway: string;
}

export interface Quiz {
  moduleId: number;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  choices: string[];
  correctIndex: number;
}

export interface VideoInfo {
  id: string;
  title: string;
  source: string;
}

export interface UserProfile {
  domain: string;
}

export interface ProgressEntry {
  lessonId: string;
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
}

export interface PersonalizedContent {
  lessonId: string;
  content: string;
  exercise: string;
}

export interface CoachRequest {
  messages: CoachMessage[];
  topic?: string;
  exercise?: string;
}

export interface CoachMessage {
  role: "user" | "assistant";
  content: string;
}

export interface PersonalizeRequest {
  lessonId: string;
}

export interface PersonalizeResponse {
  content: string;
  exercise: string;
}

// --- Case Study Types ---

// Tier IDs are per-course, kebab-case strings. They do not need to be unique
// across courses, but scenario IDs must be globally unique.
export type CaseStudyTierId = string;

export type CaseStudyScenarioMode = "simulation" | "drill";

export interface CaseStudyTier {
  id: CaseStudyTierId;
  title: string;
  description: string;
  prerequisiteModules: number[];
  scenarios: CaseStudyScenario[];
}

export interface CaseStudyScenario {
  id: string;
  tierId: CaseStudyTierId;
  title: string;
  premise: string;
  briefing: string;
  competencies: string[];
  keyTensions: string;
  stakeholders: CaseStudyStakeholder[];
  estimatedMinutes: number;
  // When omitted, treated as "simulation" (the existing open-ended chat flow).
  mode?: CaseStudyScenarioMode;
  // Required when mode === "drill". An ordered list of scripted scenes with
  // gated decision points.
  scenes?: CaseStudyScene[];
}

export interface CaseStudyStakeholder {
  name: string;
  role: string;
}

// --- Drill-mode scenes and gates ---

export interface CaseStudyScene {
  id: string;
  title: string;
  // Markdown-ish narration that sets the scene. Shown before stakeholder chat
  // opens and before any gates are presented.
  narration: string;
  // Bias names this scene is engineered to trigger. Metadata only — hidden
  // from the learner during the scene, surfaced in the debrief.
  biasesTargeted: string[];
  // Optional scene-specific context appended to the stakeholder chat system
  // prompt (e.g. "In this scene, Jordan is panicked because three accounts
  // are in review").
  stakeholderContext?: string;
  // Decision points the learner must complete before advancing to the next
  // scene. Completed in order.
  gates: CaseStudyGate[];
}

export type CaseStudyGate =
  | ReferenceClassGate
  | StructuredDisagreementGate
  | ConfidenceGate
  | PremortemGate
  | KillCriteriaGate
  | DecisionMemoGate;

export interface GateBase {
  id: string;
  prompt: string;
  // Optional pointer to an earlier gate in the same scenario. When set, the
  // learner's prior artifact is rendered alongside this gate so they can
  // see what they previously committed to.
  referencesGateId?: string;
  // When set, this gate is not required to advance if the learner has
  // chosen one of the listed options in the referenced gate. The gate
  // still renders so the learner can complete it if they want to.
  optionalIfChosen?: {
    gateId: string;
    optionIds: string[];
  };
}

export interface ReferenceClassGate extends GateBase {
  kind: "reference-class";
  // What the learner should compile the reference class from.
  referenceClassHint: string;
}

export interface StructuredDisagreementGate extends GateBase {
  kind: "structured-disagreement";
  options: StructuredDisagreementOption[];
}

export interface StructuredDisagreementOption {
  id: string;
  label: string;
  // When true, the learner must write a justification to select this option.
  requiresJustification: boolean;
}

export interface ConfidenceGate extends GateBase {
  kind: "confidence";
  min: number;
  max: number;
}

export interface PremortemGate extends GateBase {
  kind: "premortem";
  // Framing read to the learner — e.g. "It's end of Q2. The launch missed."
  framing: string;
  reasonCount: number;
}

export interface KillCriteriaGate extends GateBase {
  kind: "kill-criteria";
  minCriteria: number;
  // Shown as placeholder / hint — e.g. "metric + threshold + date".
  criteriaHint: string;
}

export interface DecisionMemoGate extends GateBase {
  kind: "decision-memo";
  options: DecisionMemoOption[];
}

export interface DecisionMemoOption {
  id: string;
  label: string;
}

// --- Artifacts (what the learner produces at each gate) ---

export type CaseStudyArtifact =
  | ReferenceClassArtifact
  | StructuredDisagreementArtifact
  | ConfidenceArtifact
  | PremortemArtifact
  | KillCriteriaArtifact
  | DecisionMemoArtifact;

export interface ReferenceClassArtifact {
  kind: "reference-class";
  // A single realistic ship-time estimate (weeks), informed by the prior
  // launches in the scene's reference class.
  estimate: number;
  // One-sentence reasoning — which prior launches anchored the estimate.
  reasoning: string;
}

export interface StructuredDisagreementArtifact {
  kind: "structured-disagreement";
  optionId: string;
  justification: string;
}

export interface ConfidenceArtifact {
  kind: "confidence";
  value: number;
}

export interface PremortemArtifact {
  kind: "premortem";
  reasons: string[];
}

export interface KillCriteriaArtifact {
  kind: "kill-criteria";
  criteria: string[];
}

export interface DecisionMemoArtifact {
  kind: "decision-memo";
  optionId: string;
  rationale: string;
}

// --- Persistence ---

export interface CaseStudyDrillState {
  scenarioId: string;
  currentSceneId: string;
  // Keyed by gate id.
  artifacts: Record<string, CaseStudyArtifact>;
  completed: boolean;
  debrief?: string;
  updatedAt?: string;
}

export interface CaseStudyProgress {
  scenarioId: string;
  tierId: CaseStudyTierId;
  completed: boolean;
  competenciesDemonstrated: string[];
  completedAt?: string;
}

export interface SimulationMessage {
  role: "user" | "assistant";
  content: string;
}

export interface SimulationRequest {
  scenarioId: string;
  messages: SimulationMessage[];
}

export interface SimulationResponse {
  content: string;
  isDebrief: boolean;
  competencies?: string[];
}

// --- Drill mode API shapes ---

export interface DrillDebriefRequest {
  scenarioId: string;
  artifacts: Record<string, CaseStudyArtifact>;
}

export interface DrillDebriefResponse {
  debrief: string;
  competencies: string[];
}

export const PM_COMPETENCIES = [
  "Discovery & Research",
  "Prioritization",
  "Stakeholder Management",
  "Data & Metrics",
  "Communication",
  "Strategic Thinking",
  "Risk Management",
  "Customer Empathy",
  "Influence Without Authority",
  "Tradeoff Articulation",
] as const;

export type PMCompetency = (typeof PM_COMPETENCIES)[number];
