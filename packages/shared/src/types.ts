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

export type CaseStudyTierId = "foundations" | "intermediate" | "advanced";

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
}

export interface CaseStudyStakeholder {
  name: string;
  role: string;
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
