export interface Module {
  id: number;
  title: string;
  description: string;
  color: string;
  lessons: Lesson[];
  quiz: Quiz;
}

export interface Lesson {
  id: string;
  moduleId: number;
  title: string;
  content: string;
  exercise: string;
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
