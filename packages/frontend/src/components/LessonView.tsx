import React from "react";
import { VIDEOS, parseLessonId, findModule } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";
import { DIAGRAMS } from "../diagrams/index";
import { T, MODULE_COLORS } from "../theme";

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

const ROMAN_UPPER = ["I", "II", "III", "IV", "V"];
const ROMAN_LOWER = ["i", "ii", "iii", "iv", "v"];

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

  // Find next lesson
  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = mod.lessons[lessonIndex + 1];

  const contentText = personalized?.content ?? lesson.content;
  const exerciseText = personalized?.exercise ?? lesson.exercise;
  const accentColor = MODULE_COLORS[moduleId - 1];

  // Inline parser: supports **bold** and an optional leading "Label:" auto-bold.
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
          <strong key={i} style={{ color: T.ink, fontWeight: 600 }}>
            {p.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{p}</React.Fragment>;
    });
    if (leadLabel) {
      return (
        <>
          <strong style={{ color: T.ink, fontWeight: 600 }}>{leadLabel}.</strong>{" "}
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
      // Bullet group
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
                  paddingLeft: 22,
                  marginBottom: 10,
                  lineHeight: 1.75,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    color: accentColor,
                    fontWeight: 600,
                  }}
                >
                  {"\u25E6"}
                </span>
                {renderInline(it, true)}
              </li>
            ))}
          </ul>
        );
        continue;
      }
      // Numbered group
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
              counterReset: "lesson-counter",
            }}
          >
            {items.map((it, j) => (
              <li
                key={j}
                style={{
                  position: "relative",
                  paddingLeft: 40,
                  marginBottom: 14,
                  lineHeight: 1.75,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 28,
                    textAlign: "right",
                    fontFamily: T.fontSans,
                    fontSize: 12,
                    letterSpacing: 1,
                    color: accentColor,
                    fontWeight: 600,
                    lineHeight: "1.75em",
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
      // Subheader: short line ending in ":" (e.g. "By company stage:")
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
              fontFamily: T.fontSans,
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: accentColor,
              fontWeight: 600,
              margin: "32px 0 14px",
              paddingBottom: 6,
              borderBottom: `0.5px solid ${T.paperRule}`,
            }}
          >
            {trimmed.slice(0, -1)}
          </h3>
        );
        i++;
        continue;
      }
      // Paragraph — first one gets lead styling
      const isLead = paraIdx === 0;
      paraIdx++;
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          style={{
            fontSize: isLead ? 17 : 15,
            lineHeight: isLead ? 1.7 : 1.8,
            color: isLead ? T.ink : T.inkLight,
            margin: "0 0 1.5em",
            fontWeight: isLead ? 400 : 400,
          }}
        >
          {renderInline(raw)}
        </p>
      );
      i++;
    }
    return blocks;
  };

  return (
    <div style={{ background: T.paperAlt, minHeight: "100vh", padding: "40px 24px" }}>
      {/* Responsive margin line hiding */}
      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>

      {/* Content card */}
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "40px 40px 40px 100px",
          position: "relative",
        }}
      >
        {/* Margin line */}
        <div
          className="margin-line"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 72,
            width: 1,
            background: T.marginLine,
          }}
        />

        {/* Breadcrumb */}
        <div
          onClick={() => onNavigate({ course: courseId, module: moduleId })}
          style={{
            color: T.accentDark,
            fontFamily: T.fontSerif,
            fontSize: 14,
            cursor: "pointer",
            marginBottom: 32,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          {"\u2190"} Module {moduleId}: {mod.title}
        </div>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              fontVariant: "small-caps",
              color: MODULE_COLORS[moduleId - 1],
              marginBottom: 8,
            }}
          >
            MODULE {ROMAN_UPPER[moduleId - 1]} {"\u00B7"} SECTION {ROMAN_LOWER[lessonIndex]}
          </div>
          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 24,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 12px",
            }}
          >
            {lesson.title}
          </h1>
          <div style={{ display: "flex", gap: 12 }}>
            {isCompleted && (
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  color: T.success,
                  fontSize: 14,
                }}
              >
                reviewed {"\u2713"}
              </span>
            )}
            {isPersonalized && (
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  color: T.accentWarm,
                  fontSize: 14,
                }}
              >
                tailored
              </span>
            )}
          </div>
        </div>

        {/* Diagram */}
        {DiagramComponent && (
          <div
            style={{
              borderRadius: 8,
              overflow: "hidden",
              border: `0.5px solid ${T.paperRule}`,
              marginBottom: 28,
            }}
          >
            <DiagramComponent />
          </div>
        )}

        {/* Content */}
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 15,
            lineHeight: 1.8,
            color: T.inkLight,
            marginBottom: 28,
          }}
        >
          {!isPersonalized && !personalized && (
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                color: T.inkMuted,
                fontSize: 14,
                marginBottom: 16,
              }}
            >
              Tailored content may be preparing. This is the standard version.
            </div>
          )}
          {renderLessonContent(contentText)}
        </div>

        {/* Real-world examples */}
        {!isPersonalized && lesson.realWorldExamples && lesson.realWorldExamples.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: MODULE_COLORS[moduleId - 1],
                marginBottom: 16,
              }}
            >
              Real-world examples
            </div>
            {lesson.realWorldExamples.map((ex, i) => (
              <div
                key={i}
                style={{
                  background: T.paperAlt,
                  border: `0.5px solid ${T.paperRule}`,
                  borderRadius: 8,
                  padding: "20px 22px",
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 10,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    color: T.inkMuted,
                    marginBottom: 6,
                  }}
                >
                  {ex.company}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 16,
                    fontWeight: 500,
                    color: T.ink,
                    marginBottom: 10,
                  }}
                >
                  {ex.title}
                </div>
                <p
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 14,
                    lineHeight: 1.75,
                    color: T.inkLight,
                    margin: "0 0 12px",
                  }}
                >
                  {ex.story}
                </p>
                <p
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: T.inkMuted,
                    margin: 0,
                  }}
                >
                  Takeaway: {ex.takeaway}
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
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                border: `0.5px solid ${T.paperRule}`,
                borderRadius: 8,
                overflow: "hidden",
                marginBottom: 28,
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = T.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = T.paperRule;
              }}
            >
              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
                style={{
                  width: "100%",
                  display: "block",
                  height: 240,
                  objectFit: "cover",
                }}
              />
              <div style={{ padding: 20 }}>
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 10,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: T.inkMuted,
                    marginBottom: 6,
                  }}
                >
                  Recommended viewing
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    color: T.ink,
                    fontSize: 16,
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  {video.title}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    color: T.inkMuted,
                    fontSize: 13,
                    marginBottom: 10,
                  }}
                >
                  {video.source}
                </div>
                <span style={{ color: T.accentDark, fontFamily: T.fontSerif, fontSize: 14 }}>
                  Watch on YouTube {"\u2197"}
                </span>
              </div>
            </div>
          </a>
        )}

        {/* Exercise */}
        <div
          style={{
            borderLeft: `2px solid ${T.accent}`,
            paddingLeft: 20,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 11,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: T.accent,
              marginBottom: 12,
            }}
          >
            Exercise
          </div>
          <p
            style={{
              fontFamily: T.fontSerif,
              color: T.inkLight,
              fontSize: 14,
              lineHeight: 1.7,
              marginBottom: 16,
            }}
          >
            {exerciseText}
          </p>
          <span
            onClick={() =>
              onOpenCoach({ topic: lesson.title, exercise: exerciseText })
            }
            style={{
              fontFamily: T.fontSerif,
              color: T.accentDark,
              fontSize: 14,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            Discuss with your tutor {"\u2192"}
          </span>
        </div>

        {/* Bottom navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            {isCompleted ? (
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  color: T.success,
                  fontSize: 14,
                }}
              >
                reviewed {"\u2713"}
              </span>
            ) : (
              <button
                onClick={() => onMarkComplete(lessonId)}
                style={{
                  background: T.paperAlt,
                  border: `0.5px solid ${T.paperRule}`,
                  borderRadius: 8,
                  padding: "10px 20px",
                  fontFamily: T.fontSerif,
                  color: T.inkLight,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = T.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = T.paperRule;
                }}
              >
                Mark as reviewed
              </button>
            )}
          </div>
          <div>
            {nextLesson ? (
              <span
                onClick={() => onNavigate({ course: courseId, lesson: nextLesson.id })}
                style={{
                  fontFamily: T.fontSerif,
                  color: T.accentDark,
                  fontSize: 14,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textDecoration = "none";
                }}
              >
                Next section {"\u2192"}
              </span>
            ) : (
              <span
                onClick={() => onNavigate({ course: courseId, module: moduleId })}
                style={{
                  fontFamily: T.fontSerif,
                  color: T.accentDark,
                  fontSize: 14,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textDecoration = "none";
                }}
              >
                Back to module {"\u2192"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
