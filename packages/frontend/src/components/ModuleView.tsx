import React, { useState } from "react";
import { findCourse, findModule, quizKey } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";
import { T } from "../theme";
import { moduleWord, toRoman } from "../utils/formatters";

type ViewState =
  | "onboarding"
  | "catalog"
  | { course: string }
  | { course: string; module: number }
  | { course: string; lesson: string }
  | { course: string; quiz: number }
  | { course: string; caseStudy: CaseStudyTierId }
  | { course: string; simulation: string };

interface ModuleViewProps {
  courseId: string;
  moduleId: number;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  onNavigate: (view: ViewState) => void;
  // Accepted for caller compatibility; unused in this view.
  onOpenCoach?: (context?: { topic?: string; exercise?: string }) => void;
}

const monoCaps: React.CSSProperties = {
  fontFamily: T.fontMono,
  textTransform: "uppercase",
  letterSpacing: 2,
};

// Synthesize editorial page numbers (no real pagination; pure typographic
// flourish). Each lesson covers ~14 pages, starting at 1 within the module.
function pageRange(idx: number): string {
  const start = idx * 14 + 1;
  const end = start + 13;
  const pad = (n: number) => String(n).padStart(3, "0");
  return `pp. ${pad(start)}–${pad(end)}`;
}

export default function ModuleView({
  courseId,
  moduleId,
  progress,
  personalizedContent,
  onNavigate,
}: ModuleViewProps) {
  const course = findCourse(courseId)!;
  const mod = findModule(courseId, moduleId)!;
  const modIdx = course.modules.findIndex((m) => m.id === moduleId);
  const prevMod = course.modules[modIdx - 1];
  const nextMod = course.modules[modIdx + 1];
  const quizProgress = progress[quizKey(courseId, mod.id)];
  const personalizedIds = new Set(personalizedContent.map((p) => p.lessonId));
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const totalLessons = mod.lessons.length;
  const estimatedMinutes = Math.max(15, totalLessons * 22);
  const folioN = String(modIdx + 1).padStart(2, "0");

  return (
    <div
      className="module-root"
      style={{
        background: T.paper,
        color: T.ink,
        fontFamily: T.fontSerif,
        minHeight: "100vh",
      }}
    >
      <div
        className="module-page"
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "120px 1fr",
          minHeight: "100vh",
        }}
      >
        {/* Folio gutter */}
        <aside
          className="module-gutter"
          style={{
            borderRight: `0.5px solid ${T.ink}`,
            paddingTop: 64,
            paddingBottom: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            className="module-numeral"
            style={{
              fontFamily: T.fontDisplay,
              fontSize: 130,
              lineHeight: 0.9,
              fontStyle: "italic",
              fontWeight: 500,
              color: T.accent,
              letterSpacing: -4,
            }}
          >
            {mod.id}
          </div>
          <div
            style={{
              ...monoCaps,
              fontSize: 9,
              letterSpacing: 2.5,
              color: T.inkSoft,
              marginTop: 12,
            }}
          >
            Module {moduleWord(modIdx)}
          </div>
        </aside>

        {/* Reading column */}
        <main
          className="module-reading"
          style={{
            padding: "32px 64px 80px 48px",
          }}
        >
          {/* Folio nav */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: `0.5px solid ${T.rule}`,
              paddingBottom: 12,
              marginBottom: 48,
              ...monoCaps,
              fontSize: 10,
            }}
          >
            <span
              onClick={() => onNavigate({ course: courseId })}
              style={{ color: T.accent, cursor: "pointer" }}
            >
              ← {course.title}
            </span>
            <span style={{ color: T.inkMute }}>
              Folio {folioN} · ~{estimatedMinutes} min
            </span>
          </div>

          {/* Eyebrow */}
          <div
            style={{
              ...monoCaps,
              fontSize: 11,
              color: T.accent,
              marginBottom: 16,
            }}
          >
            Module {moduleWord(modIdx)}
          </div>

          {/* H1 */}
          <h1
            className="module-h1"
            style={{
              fontFamily: T.fontDisplay,
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: -1,
              lineHeight: 1.05,
              margin: "0 0 20px",
              textWrap: "balance" as React.CSSProperties["textWrap"],
              color: T.ink,
            }}
          >
            {mod.title}
          </h1>

          {/* Deck */}
          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 19,
              fontStyle: "italic",
              lineHeight: 1.55,
              color: T.inkSoft,
              margin: "0 0 48px",
              maxWidth: "62ch",
              textWrap: "pretty" as React.CSSProperties["textWrap"],
            }}
          >
            {mod.description}
          </p>

          {/* Section header — § Contents */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              marginBottom: 8,
            }}
          >
            <div style={{ ...monoCaps, fontSize: 11, color: T.ink }}>
              § Contents
            </div>
            <div style={{ flex: 1, height: 1, background: T.ink }} />
            <div style={{ ...monoCaps, fontSize: 10, color: T.inkMute }}>
              {totalLessons} lessons
            </div>
          </div>

          {/* Lesson rows */}
          <div>
            {mod.lessons.map((lesson, idx) => {
              const isCompleted = !!progress[lesson.id]?.completed;
              const isPersonalized = personalizedIds.has(lesson.id);
              return (
                <div
                  key={lesson.id}
                  onClick={() => onNavigate({ course: courseId, lesson: lesson.id })}
                  className="module-lesson-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr auto",
                    columnGap: 14,
                    alignItems: "baseline",
                    padding: "20px 0 22px",
                    borderBottom: `0.5px dotted ${T.rule}`,
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    const title = e.currentTarget.querySelector(
                      ".module-lesson-title",
                    ) as HTMLElement | null;
                    if (title) title.style.color = T.accent;
                  }}
                  onMouseLeave={(e) => {
                    const title = e.currentTarget.querySelector(
                      ".module-lesson-title",
                    ) as HTMLElement | null;
                    if (title) title.style.color = T.ink;
                  }}
                >
                  {/* Roman index */}
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: T.fontDisplay,
                      fontSize: 22,
                      fontStyle: "italic",
                      fontWeight: 500,
                      color: T.accent,
                      lineHeight: 1.15,
                    }}
                  >
                    {toRoman(idx + 1)}.
                  </div>

                  {/* Title + leader dots */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      minWidth: 0,
                    }}
                  >
                    <span
                      className="module-lesson-title"
                      style={{
                        fontFamily: T.fontDisplay,
                        fontSize: 26,
                        fontWeight: 600,
                        lineHeight: 1.15,
                        color: T.ink,
                        transition: "color 150ms ease",
                      }}
                    >
                      {lesson.title}
                    </span>
                    <span
                      className="module-lesson-leader"
                      style={{
                        flex: 1,
                        borderBottom: `0.5px dotted ${T.rule}`,
                        margin: "0 12px",
                        transform: "translateY(-6px)",
                      }}
                    />
                  </div>

                  {/* Page range */}
                  <div
                    style={{
                      ...monoCaps,
                      fontSize: 10,
                      letterSpacing: 1.5,
                      color: T.inkMute,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {pageRange(idx)}
                  </div>

                  {/* Row 2: summary + status, spans cols 2–3 */}
                  <div
                    className="module-lesson-body"
                    style={{
                      gridColumn: "2 / span 2",
                      marginTop: 8,
                    }}
                  >
                    {lesson.summary && (
                      <p
                        style={{
                          fontFamily: T.fontSerif,
                          fontSize: 15.5,
                          lineHeight: 1.55,
                          color: T.inkSoft,
                          margin: 0,
                          maxWidth: "62ch",
                        }}
                      >
                        {lesson.summary}
                      </p>
                    )}
                    {/* Status row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 16,
                        marginTop: lesson.summary ? 10 : 0,
                      }}
                    >
                      <span
                        style={{
                          ...monoCaps,
                          fontSize: 10,
                          color: T.accent,
                        }}
                      >
                        Read §{toRoman(idx + 1)} →
                      </span>
                      {isPersonalized && (
                        <span
                          style={{
                            ...monoCaps,
                            fontSize: 9,
                            letterSpacing: 1.5,
                            color: T.accentWarm,
                          }}
                        >
                          Tailored
                        </span>
                      )}
                      {isCompleted && (
                        <span
                          style={{
                            ...monoCaps,
                            fontSize: 9,
                            letterSpacing: 1.5,
                            color: T.success,
                          }}
                        >
                          Reviewed ✓
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Module exam (preserved feature, editorial styling) */}
          {mod.quiz && (
            <div
              onClick={() => onNavigate({ course: courseId, quiz: moduleId })}
              style={{
                marginTop: 36,
                padding: "20px 24px",
                background: T.paperDeep,
                borderTop: `2px solid ${T.ink}`,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    ...monoCaps,
                    fontSize: 10,
                    color: T.accent,
                    marginBottom: 6,
                  }}
                >
                  Module exam
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 15,
                    color: T.inkSoft,
                  }}
                >
                  {quizProgress?.quizScore != null
                    ? `Score ${quizProgress.quizScore}/${quizProgress.quizTotal}`
                    : `${mod.quiz.questions.length} questions`}
                </div>
              </div>
              <div
                style={{
                  ...monoCaps,
                  fontSize: 10,
                  color: T.accent,
                }}
              >
                {quizProgress?.quizScore != null ? "Retake →" : "Begin exam →"}
              </div>
            </div>
          )}

          {/* Further reading reveal */}
          {mod.resources.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <button
                type="button"
                onClick={() => setResourcesOpen((v) => !v)}
                aria-expanded={resourcesOpen}
                style={{
                  ...monoCaps,
                  fontSize: 11,
                  color: T.ink,
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: resourcesOpen ? 16 : 0,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    transform: resourcesOpen ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 150ms ease",
                    fontSize: 9,
                  }}
                >
                  ▸
                </span>
                Further reading ({mod.resources.length})
              </button>
              {resourcesOpen && (
                <div>
                  {mod.resources.map((r, i) => (
                    <a
                      key={i}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "90px 1fr auto",
                        columnGap: 16,
                        alignItems: "baseline",
                        padding: "14px 0",
                        borderTop: `0.5px solid ${T.rule}`,
                        textDecoration: "none",
                        color: "inherit",
                      }}
                    >
                      <span
                        style={{
                          ...monoCaps,
                          fontSize: 10,
                          color: T.accent,
                        }}
                      >
                        {r.type === "book" ? "Book" : "Essay"}
                      </span>
                      <span
                        style={{
                          fontFamily: T.fontSerif,
                          fontSize: 14,
                          color: T.ink,
                          lineHeight: 1.4,
                        }}
                      >
                        {r.title}
                      </span>
                      <span
                        style={{
                          fontFamily: T.fontMono,
                          fontSize: 10,
                          color: T.inkMute,
                          letterSpacing: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {r.author}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div
            style={{
              marginTop: 80,
              paddingTop: 18,
              borderTop: `0.5px solid ${T.ink}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", gap: 16, ...monoCaps, fontSize: 10, color: T.inkMute }}>
              <span>End of module {toRoman(mod.id).toUpperCase()}</span>
              {prevMod && (
                <span
                  onClick={() => onNavigate({ course: courseId, module: prevMod.id })}
                  style={{ cursor: "pointer", color: T.inkSoft }}
                >
                  ← Module {prevMod.id}
                </span>
              )}
            </div>
            {nextMod ? (
              <span
                onClick={() => onNavigate({ course: courseId, module: nextMod.id })}
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: 24,
                  fontStyle: "italic",
                  color: T.accent,
                  cursor: "pointer",
                  textWrap: "balance" as React.CSSProperties["textWrap"],
                }}
              >
                Module {nextMod.id}: {nextMod.title} →
              </span>
            ) : (
              <span
                onClick={() => onNavigate({ course: courseId })}
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: 24,
                  fontStyle: "italic",
                  color: T.accent,
                  cursor: "pointer",
                }}
              >
                End of course →
              </span>
            )}
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 840px) {
          .module-page { grid-template-columns: 1fr !important; }
          .module-gutter {
            flex-direction: row !important;
            align-items: baseline !important;
            justify-content: space-between !important;
            gap: 16px;
            border-right: none !important;
            border-bottom: 0.5px solid ${T.ink};
            padding: 24px 24px 16px !important;
          }
          .module-numeral { font-size: 80px !important; line-height: 1 !important; }
          .module-reading { padding: 32px 24px 64px !important; }
          .module-h1 { font-size: 44px !important; letter-spacing: -0.5px !important; }
        }
        @media (max-width: 640px) {
          .module-numeral { font-size: 64px !important; }
          .module-lesson-row { grid-template-columns: 32px 1fr !important; column-gap: 10px !important; }
          .module-lesson-leader { display: none !important; }
          .module-lesson-row > div:nth-child(3) {
            grid-column: 2 / -1;
            margin-top: 4px;
          }
          .module-lesson-body { grid-column: 2 / -1 !important; }
        }
      `}</style>
    </div>
  );
}
