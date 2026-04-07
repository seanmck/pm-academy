import React from "react";
import { VIDEOS, parseLessonId, findModule } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";
import { DIAGRAMS } from "../diagrams/index";

// Transit prototype palette — scoped to this file.
const TM = {
  paper: "#F5F1E8",
  white: "#FFFFFF",
  ink: "#15171A",
  inkSoft: "#3D4148",
  inkBody: "#2A2D33",
  inkMuted: "#7A7E86",
  rule: "#15171A",
  ruleSoft: "#E6E0CF",
  lines: [
    "#DC241F", // Module 1 — red
    "#003688", // Module 2 — dark blue
    "#00782A", // Module 3 — green
    "#B36300", // Module 4 — orange (swapped from yellow for legibility on white)
    "#0098D4", // Module 5 — light blue
  ],
  fontSans: "'Inter Tight', -apple-system, 'Helvetica Neue', sans-serif",
  fontSerif: "'Lora', Georgia, serif",
};

type ViewState =
  | "onboarding"
  | "catalog"
  | { course: string }
  | { course: string; module: number }
  | { course: string; lesson: string }
  | { course: string; quiz: number }
  | { course: string; caseStudy: CaseStudyTierId }
  | { course: string; simulation: string };

interface LessonViewProps {
  lessonId: string;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  onNavigate: (view: ViewState) => void;
  onMarkComplete: (lessonId: string) => void;
  onOpenCoach: (context?: { topic?: string; exercise?: string }) => void;
}

export default function LessonView({
  lessonId,
  progress,
  personalizedContent,
  onNavigate,
  onMarkComplete,
  onOpenCoach,
}: LessonViewProps) {
  const parsed = parseLessonId(lessonId)!;
  const courseId = parsed.courseId;
  const moduleId = parsed.moduleId;
  const mod = findModule(courseId, moduleId)!;
  const lesson = mod.lessons.find((l) => l.id === lessonId)!;
  const isCompleted = progress[lessonId]?.completed;
  const personalized = personalizedContent.find((p) => p.lessonId === lessonId);
  const isPersonalized = !!personalized;
  const video = VIDEOS[lessonId];
  const DiagramComponent = DIAGRAMS[lessonId];

  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = mod.lessons[lessonIndex + 1];

  const contentText = personalized?.content ?? lesson.content;
  const exerciseText = personalized?.exercise ?? lesson.exercise;
  const lineColor = TM.lines[(moduleId - 1) % TM.lines.length];

  // ---- Inline + block content rendering --------------------------------------

  const renderInline = (text: string, autoBoldLabel = false): React.ReactNode => {
    let working = text;
    let leadLabel: string | null = null;
    if (autoBoldLabel) {
      const m = working.match(/^([^:.\n]{1,40}):\s+/);
      if (m) {
        leadLabel = m[1];
        working = working.slice(m[0].length);
      }
    }
    const parts = working.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((p, i) => {
      if (p.startsWith("**") && p.endsWith("**")) {
        return (
          <strong key={i} style={{ color: TM.ink, fontWeight: 700 }}>
            {p.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{p}</React.Fragment>;
    });
    if (leadLabel) {
      return (
        <>
          <strong style={{ color: TM.ink, fontWeight: 700 }}>{leadLabel}.</strong>{" "}
          {rendered}
        </>
      );
    }
    return rendered;
  };

  const renderLessonContent = (text: string): React.ReactNode[] => {
    const lines = text.split("\n");
    const blocks: React.ReactNode[] = [];
    let i = 0;
    let paraIdx = 0;
    const isBullet = (l: string) => l.startsWith("• ") || l.startsWith("- ");
    const isNumbered = (l: string) => /^\d+\.\s/.test(l);
    while (i < lines.length) {
      const raw = lines[i];
      if (!raw.trim()) {
        i++;
        continue;
      }
      if (isBullet(raw)) {
        const items: string[] = [];
        while (i < lines.length && isBullet(lines[i])) {
          items.push(lines[i].replace(/^(•|-)\s/, ""));
          i++;
        }
        blocks.push(
          <ul
            key={`ul-${blocks.length}`}
            style={{
              margin: "0 0 1.5em",
              paddingLeft: 0,
              listStyle: "none",
            }}
          >
            {items.map((it, j) => (
              <li
                key={j}
                style={{
                  position: "relative",
                  paddingLeft: 24,
                  marginBottom: 12,
                  lineHeight: 1.75,
                }}
              >
                {/* Filled square bullet in line color */}
                <span
                  style={{
                    position: "absolute",
                    left: 2,
                    top: "0.7em",
                    width: 8,
                    height: 8,
                    background: lineColor,
                    display: "inline-block",
                  }}
                />
                {renderInline(it, true)}
              </li>
            ))}
          </ul>
        );
        continue;
      }
      if (isNumbered(raw)) {
        const items: string[] = [];
        while (i < lines.length && isNumbered(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s/, ""));
          i++;
        }
        blocks.push(
          <ol
            key={`ol-${blocks.length}`}
            style={{
              margin: "0 0 1.5em",
              paddingLeft: 0,
              listStyle: "none",
            }}
          >
            {items.map((it, j) => (
              <li
                key={j}
                style={{
                  position: "relative",
                  paddingLeft: 44,
                  marginBottom: 14,
                  lineHeight: 1.75,
                }}
              >
                {/* Tabular timetable numeral */}
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "0.15em",
                    width: 32,
                    textAlign: "right",
                    fontFamily: TM.fontSans,
                    fontSize: 13,
                    letterSpacing: 0.5,
                    color: lineColor,
                    fontWeight: 800,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {String(j + 1).padStart(2, "0")}
                </span>
                {renderInline(it, true)}
              </li>
            ))}
          </ol>
        );
        continue;
      }
      // Subheader
      const trimmed = raw.trim();
      if (
        trimmed.endsWith(":") &&
        trimmed.length <= 60 &&
        !trimmed.slice(0, -1).includes(".")
      ) {
        blocks.push(
          <h3
            key={`h-${blocks.length}`}
            style={{
              fontFamily: TM.fontSans,
              fontSize: 11,
              letterSpacing: 1.8,
              textTransform: "uppercase",
              color: lineColor,
              fontWeight: 800,
              margin: "36px 0 16px",
              paddingBottom: 8,
              borderBottom: `2px solid ${lineColor}`,
              display: "inline-block",
            }}
          >
            {trimmed.slice(0, -1)}
          </h3>
        );
        i++;
        continue;
      }
      // Paragraph
      const isLead = paraIdx === 0;
      paraIdx++;
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          style={{
            fontFamily: TM.fontSerif,
            fontSize: isLead ? 18 : 16,
            lineHeight: isLead ? 1.7 : 1.8,
            color: isLead ? TM.ink : TM.inkBody,
            margin: "0 0 1.5em",
          }}
        >
          {renderInline(raw)}
        </p>
      );
      i++;
    }
    return blocks;
  };

  // ---- Reusable inset card with a colored "tab" -----------------------------

  const InsetTab = ({ label }: { label: string }) => (
    <div
      style={{
        position: "absolute",
        top: -2,
        left: 24,
        background: lineColor,
        color: TM.white,
        fontFamily: TM.fontSans,
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: 1.8,
        textTransform: "uppercase",
        padding: "5px 10px",
        border: `3px solid ${TM.ink}`,
        borderTop: "none",
      }}
    >
      {label}
    </div>
  );

  const insetCardStyle: React.CSSProperties = {
    position: "relative",
    background: TM.white,
    border: `3px solid ${TM.ink}`,
    padding: "28px 24px 22px",
    marginBottom: 24,
  };

  // ---- Render ----------------------------------------------------------------

  return (
    <div
      style={{
        background: TM.paper,
        minHeight: "100vh",
        padding: "40px 24px",
        fontFamily: TM.fontSans,
        color: TM.ink,
      }}
    >
      <style>{`
        @media (max-width: 600px) {
          .lv-rail { display: none !important; }
          .lv-card { padding-left: 32px !important; }
        }
        .lv-link:hover { text-decoration: underline; }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {/* Breadcrumb */}
        <button
          className="lv-link"
          onClick={() => onNavigate({ course: courseId, module: moduleId })}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            color: TM.ink,
            fontFamily: TM.fontSans,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          ← Module {moduleId} · {mod.title}
        </button>

        {/* Card */}
        <div
          className="lv-card"
          style={{
            position: "relative",
            background: TM.white,
            border: `4px solid ${TM.ink}`,
            padding: "0 48px 48px 56px",
          }}
        >
          {/* Platform-sign top stripe */}
          <div
            style={{
              height: 14,
              background: lineColor,
              marginLeft: -56,
              marginRight: -48,
              marginBottom: 36,
              borderBottom: `4px solid ${TM.ink}`,
            }}
          />

          {/* Left "you are here" rail */}
          <div
            className="lv-rail"
            style={{
              position: "absolute",
              top: 18,
              bottom: 0,
              left: 24,
              width: 4,
              background: lineColor,
            }}
          />

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: lineColor,
                  border: `3px solid ${TM.ink}`,
                  boxSizing: "content-box",
                }}
              />
              <span
                style={{
                  fontFamily: TM.fontSans,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  color: TM.ink,
                }}
              >
                Line {String(moduleId).padStart(2, "0")} · Stop{" "}
                {String(lessonIndex + 1).padStart(2, "0")} of{" "}
                {String(mod.lessons.length).padStart(2, "0")}
              </span>
            </div>

            <h1
              style={{
                fontFamily: TM.fontSans,
                fontSize: 38,
                fontWeight: 800,
                letterSpacing: -0.8,
                lineHeight: 1.1,
                color: TM.ink,
                margin: "0 0 14px",
              }}
            >
              {lesson.title}
            </h1>

            {/* Thin colored underline */}
            <div
              style={{
                width: 56,
                height: 4,
                background: lineColor,
                marginBottom: 16,
              }}
            />

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {isCompleted && (
                <span
                  style={{
                    fontFamily: TM.fontSans,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: lineColor,
                    border: `2px solid ${lineColor}`,
                    padding: "3px 8px",
                  }}
                >
                  ✓ Visited
                </span>
              )}
              {isPersonalized && (
                <span
                  style={{
                    fontFamily: TM.fontSans,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: TM.white,
                    background: TM.ink,
                    padding: "4px 9px",
                  }}
                >
                  Tailored
                </span>
              )}
            </div>
          </div>

          {/* Diagram */}
          {DiagramComponent && (
            <div
              style={{
                border: `3px solid ${TM.ink}`,
                marginBottom: 28,
                overflow: "hidden",
              }}
            >
              <DiagramComponent />
            </div>
          )}

          {/* Body content */}
          <div style={{ marginBottom: 16 }}>
            {!isPersonalized && !personalized && (
              <div
                style={{
                  fontFamily: TM.fontSans,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: TM.inkMuted,
                  marginBottom: 20,
                  paddingBottom: 12,
                  borderBottom: `2px solid ${TM.ruleSoft}`,
                }}
              >
                Tailored content may be preparing — showing standard version
              </div>
            )}
            {renderLessonContent(contentText)}
          </div>

          {/* Real-world examples */}
          {!isPersonalized &&
            lesson.realWorldExamples &&
            lesson.realWorldExamples.length > 0 && (
              <div style={{ marginTop: 36, marginBottom: 12 }}>
                {lesson.realWorldExamples.map((ex, i) => (
                  <div key={i} style={insetCardStyle}>
                    <InsetTab label={`Example · ${ex.company}`} />
                    <div
                      style={{
                        fontFamily: TM.fontSans,
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: -0.3,
                        color: TM.ink,
                        marginBottom: 12,
                      }}
                    >
                      {ex.title}
                    </div>
                    <p
                      style={{
                        fontFamily: TM.fontSerif,
                        fontSize: 15,
                        lineHeight: 1.75,
                        color: TM.inkBody,
                        margin: "0 0 14px",
                      }}
                    >
                      {ex.story}
                    </p>
                    <div
                      style={{
                        fontFamily: TM.fontSans,
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        color: lineColor,
                        marginBottom: 6,
                      }}
                    >
                      Takeaway
                    </div>
                    <p
                      style={{
                        fontFamily: TM.fontSerif,
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: TM.inkSoft,
                        margin: 0,
                      }}
                    >
                      {ex.takeaway}
                    </p>
                  </div>
                ))}
              </div>
            )}

          {/* Video */}
          {video && (
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ ...insetCardStyle, padding: 0, overflow: "hidden" }}>
                <InsetTab label="Viewing" />
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  style={{
                    width: "100%",
                    display: "block",
                    height: 220,
                    objectFit: "cover",
                    borderBottom: `3px solid ${TM.ink}`,
                  }}
                />
                <div style={{ padding: "20px 24px 22px" }}>
                  <div
                    style={{
                      fontFamily: TM.fontSans,
                      fontSize: 17,
                      fontWeight: 800,
                      letterSpacing: -0.3,
                      color: TM.ink,
                      marginBottom: 6,
                    }}
                  >
                    {video.title}
                  </div>
                  <div
                    style={{
                      fontFamily: TM.fontSerif,
                      fontSize: 14,
                      color: TM.inkMuted,
                      marginBottom: 10,
                    }}
                  >
                    {video.source}
                  </div>
                  <span
                    style={{
                      fontFamily: TM.fontSans,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: lineColor,
                    }}
                  >
                    Watch on YouTube ↗
                  </span>
                </div>
              </div>
            </a>
          )}

          {/* Exercise */}
          <div style={insetCardStyle}>
            <InsetTab label="Exercise" />
            <p
              style={{
                fontFamily: TM.fontSerif,
                fontSize: 15,
                lineHeight: 1.75,
                color: TM.inkBody,
                margin: "0 0 18px",
              }}
            >
              {exerciseText}
            </p>
            <button
              onClick={() =>
                onOpenCoach({ topic: lesson.title, exercise: exerciseText })
              }
              style={{
                background: TM.white,
                border: `3px solid ${lineColor}`,
                color: lineColor,
                padding: "8px 14px",
                fontFamily: TM.fontSans,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1.2,
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "background 100ms ease, color 100ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = lineColor;
                e.currentTarget.style.color = TM.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = TM.white;
                e.currentTarget.style.color = lineColor;
              }}
            >
              Discuss with Tutor →
            </button>
          </div>

          {/* Bottom navigation */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 32,
              paddingTop: 24,
              borderTop: `2px solid ${TM.ruleSoft}`,
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div>
              {isCompleted ? (
                <span
                  style={{
                    fontFamily: TM.fontSans,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: TM.white,
                    background: lineColor,
                    border: `3px solid ${TM.ink}`,
                    padding: "8px 12px",
                    display: "inline-block",
                  }}
                >
                  ✓ Visited
                </span>
              ) : (
                <button
                  onClick={() => onMarkComplete(lessonId)}
                  style={{
                    background: TM.white,
                    border: `3px solid ${TM.ink}`,
                    padding: "10px 16px",
                    fontFamily: TM.fontSans,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    textTransform: "uppercase",
                    color: TM.ink,
                    cursor: "pointer",
                    transition: "background 100ms ease, color 100ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = lineColor;
                    e.currentTarget.style.color = TM.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = TM.white;
                    e.currentTarget.style.color = TM.ink;
                  }}
                >
                  Mark as Visited
                </button>
              )}
            </div>
            <div>
              {nextLesson ? (
                <button
                  className="lv-link"
                  onClick={() =>
                    onNavigate({ course: courseId, lesson: nextLesson.id })
                  }
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    fontFamily: TM.fontSans,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: lineColor,
                  }}
                >
                  Next Stop →
                </button>
              ) : (
                <button
                  className="lv-link"
                  onClick={() =>
                    onNavigate({ course: courseId, module: moduleId })
                  }
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    fontFamily: TM.fontSans,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: lineColor,
                  }}
                >
                  Back to Module →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
