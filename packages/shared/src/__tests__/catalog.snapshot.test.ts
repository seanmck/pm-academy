import { describe, it, expect } from "vitest";
import { CATALOG } from "../courses/index.js";

/**
 * Frozen baseline of the entire catalog. Any intentional content change must
 * update the snapshot in the same PR (`vitest -u`). Any unintentional change
 * — including the upcoming MDX migration silently dropping a field — fails
 * here loudly.
 *
 * Per-lesson hashes are also asserted so a diff tells you exactly which
 * lessons changed without scanning the full snapshot.
 */
describe("CATALOG snapshot", () => {
  it("matches the full frozen catalog", () => {
    expect(CATALOG).toMatchSnapshot();
  });

  it("matches a per-lesson content fingerprint", () => {
    const fingerprints: Record<string, number> = {};
    for (const course of CATALOG) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          // Cheap stable fingerprint: length of the serialized lesson. Not a
          // cryptographic hash — just enough to surface "this lesson changed"
          // without dumping every lesson body into the snapshot file.
          fingerprints[lesson.id] = JSON.stringify(lesson).length;
        }
      }
    }
    expect(fingerprints).toMatchSnapshot();
  });
});
