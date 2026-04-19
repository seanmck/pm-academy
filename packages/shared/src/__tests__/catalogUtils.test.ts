import { describe, it, expect } from "vitest";
import {
  parseLessonId,
  quizKey,
  findCourse,
  findModule,
  findLesson,
  findScenario,
} from "../catalogUtils.js";
import { CATALOG } from "../courses/index.js";

describe("parseLessonId", () => {
  it("parses a well-formed lesson id", () => {
    expect(parseLessonId("pm-foundations:1-1")).toEqual({
      courseId: "pm-foundations",
      moduleId: 1,
    });
  });

  it("handles multi-digit module ids", () => {
    expect(parseLessonId("some-course:12-3")).toEqual({
      courseId: "some-course",
      moduleId: 12,
    });
  });

  it("returns null when there is no colon", () => {
    expect(parseLessonId("pm-foundations-1-1")).toBeNull();
  });

  it("returns null when there is no dash after the colon", () => {
    expect(parseLessonId("pm-foundations:1")).toBeNull();
  });

  it("returns null when the module id is not numeric", () => {
    expect(parseLessonId("pm-foundations:one-1")).toBeNull();
  });
});

describe("quizKey", () => {
  it("formats the canonical quiz key", () => {
    expect(quizKey("pm-foundations", 2)).toBe("pm-foundations:quiz-2");
  });
});

describe("findCourse", () => {
  it("returns the matching course", () => {
    const course = findCourse("pm-foundations");
    expect(course?.id).toBe("pm-foundations");
  });

  it("returns undefined for an unknown id", () => {
    expect(findCourse("does-not-exist")).toBeUndefined();
  });
});

describe("findModule", () => {
  it("returns the matching module", () => {
    const mod = findModule("pm-foundations", 1);
    expect(mod?.id).toBe(1);
  });

  it("returns undefined when the course exists but module does not", () => {
    expect(findModule("pm-foundations", 999)).toBeUndefined();
  });

  it("returns undefined for an unknown course", () => {
    expect(findModule("nope", 1)).toBeUndefined();
  });
});

describe("findLesson", () => {
  it("finds a known lesson by id", () => {
    const lesson = findLesson("pm-foundations:1-1");
    expect(lesson?.id).toBe("pm-foundations:1-1");
  });

  it("returns undefined for an unknown lesson", () => {
    expect(findLesson("pm-foundations:99-99")).toBeUndefined();
  });

  it("can find every lesson currently in the catalog", () => {
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          expect(findLesson(lesson.id)?.id).toBe(lesson.id);
        }
      }
    }
  });
});

describe("findScenario", () => {
  it("returns undefined for an unknown scenario", () => {
    expect(findScenario("not-a-real-scenario")).toBeUndefined();
  });

  it("can find every case study scenario currently in the catalog", () => {
    for (const course of CATALOG) {
      for (const tier of course.caseStudyTiers ?? []) {
        for (const scenario of tier.scenarios) {
          expect(findScenario(scenario.id)?.id).toBe(scenario.id);
        }
      }
    }
  });
});
