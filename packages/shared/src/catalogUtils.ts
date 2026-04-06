import { CATALOG } from "./courses/index.js";
import type { Course, Module, Lesson, CaseStudyScenario } from "./types.js";

/**
 * Lesson IDs are formatted as "{courseId}:{moduleId}-{lessonIndex}",
 * e.g. "pm-foundations:1-1". Quiz keys use "{courseId}:quiz-{moduleId}".
 */
export function parseLessonId(lessonId: string): {
  courseId: string;
  moduleId: number;
} | null {
  const colonIdx = lessonId.indexOf(":");
  if (colonIdx === -1) return null;
  const courseId = lessonId.slice(0, colonIdx);
  const rest = lessonId.slice(colonIdx + 1);
  const dashIdx = rest.indexOf("-");
  if (dashIdx === -1) return null;
  const moduleIdStr = rest.slice(0, dashIdx);
  const moduleId = parseInt(moduleIdStr, 10);
  if (Number.isNaN(moduleId)) return null;
  return { courseId, moduleId };
}

export function quizKey(courseId: string, moduleId: number): string {
  return `${courseId}:quiz-${moduleId}`;
}

export function findCourse(courseId: string): Course | undefined {
  return CATALOG.find((c) => c.id === courseId);
}

export function findModule(
  courseId: string,
  moduleId: number,
): Module | undefined {
  const course = findCourse(courseId);
  return course?.modules.find((m) => m.id === moduleId);
}

export function findLesson(lessonId: string): Lesson | undefined {
  for (const course of CATALOG) {
    for (const mod of course.modules) {
      const lesson = mod.lessons.find((l) => l.id === lessonId);
      if (lesson) return lesson;
    }
  }
  return undefined;
}

export function findScenario(
  scenarioId: string,
): CaseStudyScenario | undefined {
  for (const course of CATALOG) {
    for (const tier of course.caseStudyTiers ?? []) {
      const scenario = tier.scenarios.find((s) => s.id === scenarioId);
      if (scenario) return scenario;
    }
  }
  return undefined;
}
