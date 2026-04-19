import { describe, it, expect } from "vitest";
import { CATALOG } from "../courses/index.js";
import { catalogSchema } from "../schema.js";
import { parseLessonId } from "../catalogUtils.js";

describe("CATALOG schema", () => {
  it("every course validates against the zod schema", () => {
    const result = catalogSchema.safeParse(CATALOG);
    if (!result.success) {
      // Surface the readable error so failures are diagnosable.
      throw new Error(
        "Catalog schema validation failed:\n" +
          JSON.stringify(result.error.format(), null, 2),
      );
    }
  });
});

describe("CATALOG invariants", () => {
  it("course ids are unique", () => {
    const ids = CATALOG.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("course order values are unique", () => {
    const orders = CATALOG.map((c) => c.order);
    expect(new Set(orders).size).toBe(orders.length);
  });

  it("modules are numbered sequentially from 1 within each course", () => {
    for (const course of CATALOG) {
      const ids = course.modules.map((m) => m.id);
      const expected = course.modules.map((_, i) => i + 1);
      expect(ids, `course ${course.id} module ids`).toEqual(expected);
    }
  });

  it("each module's quiz.moduleId matches its parent module id", () => {
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        if (mod.quiz) {
          expect(
            mod.quiz.moduleId,
            `course ${course.id} module ${mod.id} quiz`,
          ).toBe(mod.id);
        }
      }
    }
  });

  it("every lesson id is globally unique", () => {
    const seen: string[] = [];
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          seen.push(lesson.id);
        }
      }
    }
    expect(new Set(seen).size, "duplicate lesson ids").toBe(seen.length);
  });

  it("lesson ids match the {courseId}:{moduleId}-{n} format and parseLessonId agrees", () => {
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        mod.lessons.forEach((lesson, idx) => {
          const expected = `${course.id}:${mod.id}-${idx + 1}`;
          expect(lesson.id, `lesson at ${course.id}/${mod.id}/${idx}`).toBe(
            expected,
          );

          const parsed = parseLessonId(lesson.id);
          expect(parsed).not.toBeNull();
          expect(parsed!.courseId).toBe(course.id);
          expect(parsed!.moduleId).toBe(mod.id);
        });
      }
    }
  });

  it("each lesson's moduleId matches its parent module", () => {
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          expect(
            lesson.moduleId,
            `lesson ${lesson.id} moduleId`,
          ).toBe(mod.id);
        }
      }
    }
  });

  it("case study scenario ids are globally unique and tierId matches parent", () => {
    const ids: string[] = [];
    for (const course of CATALOG) {
      for (const tier of course.caseStudyTiers ?? []) {
        for (const scenario of tier.scenarios) {
          ids.push(scenario.id);
          expect(
            scenario.tierId,
            `scenario ${scenario.id} tierId`,
          ).toBe(tier.id);
        }
      }
    }
    expect(new Set(ids).size, "duplicate scenario ids").toBe(ids.length);
  });
});
