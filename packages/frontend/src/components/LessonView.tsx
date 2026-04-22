import React from "react";
import { VIDEOS, parseLessonId, findCourse, findModule } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";
import { DIAGRAMS } from "../diagrams/index";
import { T } from "../theme";
import { toRoman } from "../utils/formatters";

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
  isGuest: boolean;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  personalizationStatus: Record<string, "pending" | "failed">;
  profile?: { domain: string | null } | null;
  onNavigate: (view: ViewState) => void;
  onMarkComplete: (lessonId: string) => void;
  onOpenCoach: (context?: { topic?: string; exercise?: string }) => void;
}

const monoLabel: React.CSSProperties = {
  fontFamily: T.fontMono,
  fontSize: 10,
  letterSpacing: 2,
  textTransform: "uppercase",
};

export default function LessonView({
  lessonId,
  isGuest,
  progress,
  personalizedContent,
  personalizationStatus,
  profile,
  onNavigate,
  onMarkComplete,
  onOpenCoach,
}: LessonViewProps) {
  const parsed = parseLessonId(lessonId)!;
  const courseId = parsed.courseId;
  const moduleId = parsed.moduleId;
  const course = findCourse(courseId)!;
  const mod = findModule(courseId, moduleId)!;
  const lesson = mod.lessons.find((l) => l.id === lessonId)!;
  const isCompleted = progress[lessonId]?.completed;
  const personalized = personalizedContent.find((p) => p.lessonId === lessonId);
  const isPersonalized = !!personalized;
  const tailoringState = personalizationStatus[lessonId];
  const video = VIDEOS[lessonId];
  const DiagramComponent: React.FC | undefined = DIAGRAMS[lessonId];

  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = mod.lessons[lessonIndex + 1];
  const lessonNumeral = toRoman(lessonIndex + 1);

  const contentText = personalized?.content ?? lesson.content;
  const exerciseText = personalized?.exercise ?? lesson.exercise;
  const domain = profile?.domain ?? null;

  // Styled callout block types (::type ... :::). Add entries here to support new kinds.
  const CALLOUT_STYLES: Record<
    string,
    { bg: string; accent: string; border: string; label?: string }
  > = {
    case: {
      bg: "#F4E8D5",
      accent: T.accentWarm,
      border: "#E6D4B3",
      label: "A real case",
    },
  };
  const CALLOUT_DEFAULT = {
    bg: T.paperAlt,
    accent: T.inkLight,
    border: T.paperRule,
  };

  // Inline parser: supports **bold**, *italic*, and an optional leading "Label:" auto-bold.
  const renderInline = (text: string, autoBoldLabel = false): React.ReactNode => {
    let working = text;
    let leadLabel: string | null = null;
    if (autoBoldLabel) {
      const m = working.match(/^([^:.\n]{1,60}):\s+/);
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
      const subParts = p.split(/(\*[^*\n]+\*)/g);
      return (
        <React.Fragment key={i}>
          {subParts.map((sp, j) => {
            if (sp.length > 2 && sp.startsWith("*") && sp.endsWith("*")) {
              return <em key={j}>{sp.slice(1, -1)}</em>;
            }
            return <React.Fragment key={j}>{sp}</React.Fragment>;
          })}
        </React.Fragment>
      );
    });
    if (leadLabel) {
      return (
        <>
          <strong style={{ color: T.ink, fontWeight: 600 }}>{leadLabel}:</strong>{" "}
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
    let firstParagraphRendered = false;
    let diagramRendered = false;
    const isBullet = (l: string) => l.startsWith("• ") || l.startsWith("- ");
    const isNumbered = (l: string) => /^\d+\.\s/.test(l);
    const isVignette = (l: string) => l.startsWith("> ") || l === ">";
    while (i < lines.length) {
      const raw = lines[i];
      if (!raw.trim()) {
        i++;
        continue;
      }

      // Diagram marker
      if (raw.trim() === "[diagram]" && DiagramComponent && !diagramRendered) {
        diagramRendered = true;
        blocks.push(
          <div
            key={`diagram-${blocks.length}`}
            style={{
              borderRadius: 8,
              overflow: "hidden",
              border: `0.5px solid ${T.rule}`,
              margin: "28px 0",
            }}
          >
            <DiagramComponent />
          </div>,
        );
        i++;
        continue;
      }

      // Markdown image
      const imgMatch = raw.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        const caption = imgMatch[1];
        blocks.push(
          <figure
            key={`img-${blocks.length}`}
            style={{ margin: "28px 0", textAlign: "center" }}
          >
            <img
              src={imgMatch[2]}
              alt={caption}
              style={{
                maxWidth: "100%",
                maxHeight: 400,
                borderRadius: 8,
                objectFit: "contain",
              }}
            />
            {caption && (
              <figcaption
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  fontSize: 13,
                  color: T.inkMute,
                  marginTop: 8,
                }}
              >
                {caption}
              </figcaption>
            )}
          </figure>,
        );
        i++;
        continue;
      }
      // Callout block: :::type [title] ... :::
      const calloutOpen = raw.trim().match(/^:::(\w+)(?:\s+(.+))?$/);
      if (calloutOpen && raw.trim() !== ":::") {
        const type = calloutOpen[1];
        const title = calloutOpen[2];
        const style = CALLOUT_STYLES[type] ?? CALLOUT_DEFAULT;
        const displayTitle = title ?? style.label;
        i++;
        const innerLines: string[] = [];
        while (i < lines.length && lines[i].trim() !== ":::") {
          innerLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++; // consume closing :::
        blocks.push(
          <aside
            key={`callout-${blocks.length}`}
            style={{
              margin: "32px 0",
              padding: "20px 28px 4px",
              background: style.bg,
              border: `0.5px solid ${style.border}`,
              borderRadius: 8,
            }}
          >
            {displayTitle && (
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  color: style.accent,
                  fontWeight: 600,
                  marginBottom: 14,
                }}
              >
                {displayTitle}
              </div>
            )}
            {renderLessonContent(innerLines.join("\n"))}
          </aside>,
        );
        continue;
      }
      // Vignette group (markdown-style blockquote, set apart with a tinted card)
      if (isVignette(raw)) {
        const paras: string[] = [];
        while (i < lines.length) {
          if (isVignette(lines[i])) {
            const content = lines[i] === ">" ? "" : lines[i].slice(2);
            if (content) paras.push(content);
            i++;
          } else if (!lines[i].trim()) {
            let j = i + 1;
            while (j < lines.length && !lines[j].trim()) j++;
            if (j < lines.length && isVignette(lines[j])) {
              i = j;
            } else {
              break;
            }
          } else {
            break;
          }
        }
        blocks.push(
          <blockquote
            key={`vq-${blocks.length}`}
            style={{
              margin: "0 0 2em",
              padding: "24px 28px",
              background: T.paperAlt,
              borderLeft: `3px solid ${T.accent}`,
              borderRadius: 2,
              fontFamily: T.fontSerif,
              fontSize: 16,
              lineHeight: 1.85,
              color: T.ink,
            }}
          >
            {paras.map((p, j) => (
              <p key={j} style={{ margin: j === 0 ? 0 : "1em 0 0 0" }}>
                {renderInline(p)}
              </p>
            ))}
          </blockquote>
        );
        continue;
      }

      // Bullet list
      if (isBullet(raw)) {
        const items: string[] = [];
        while (i < lines.length && isBullet(lines[i])) {
          items.push(lines[i].replace(/^(•|-)\s/, ""));
          i++;
        }
        blocks.push(
          <ul
            key={`ul-${blocks.length}`}
            style={{ margin: "0 0 1.5em", paddingLeft: 0, listStyle: "none" }}
          >
            {items.map((it, j) => (
              <li
                key={j}
                style={{
                  position: "relative",
                  paddingLeft: 22,
                  marginBottom: 10,
                  lineHeight: 1.75,
                  fontSize: 17,
                  color: T.ink,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    color: T.accent,
                    fontWeight: 600,
                  }}
                >
                  {"◦"}
                </span>
                {renderInline(it, true)}
              </li>
            ))}
          </ul>,
        );
        continue;
      }

      // Numbered list with italic Roman counters
      if (isNumbered(raw)) {
        const items: string[] = [];
        while (i < lines.length && isNumbered(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s/, ""));
          i++;
        }
        blocks.push(
          <ol
            key={`ol-${blocks.length}`}
            style={{ margin: "8px 0 24px", padding: 0, listStyle: "none" }}
          >
            {items.map((it, j) => (
              <li
                key={j}
                style={{
                  position: "relative",
                  paddingLeft: 56,
                  marginBottom: 18,
                  fontSize: 17,
                  lineHeight: 1.7,
                  color: T.ink,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 4,
                    width: 40,
                    textAlign: "right",
                    fontFamily: T.fontDisplay,
                    fontStyle: "italic",
                    fontSize: 26,
                    fontWeight: 500,
                    color: T.accent,
                    lineHeight: 1,
                  }}
                >
                  {toRoman(j + 1)}
                </span>
                {renderInline(it, true)}
              </li>
            ))}
          </ol>,
        );
        continue;
      }

      // Subhead: short line ending in ":" — italic § + Cormorant
      const trimmed = raw.trim();
      if (
        trimmed.endsWith(":") &&
        trimmed.length <= 60 &&
        !trimmed.slice(0, -1).includes(".")
      ) {
        blocks.push(
          <div
            key={`h-${blocks.length}`}
            style={{
              marginTop: 36,
              marginBottom: 14,
              display: "flex",
              alignItems: "baseline",
              gap: 14,
            }}
          >
            <span
              style={{
                fontFamily: T.fontDisplay,
                fontStyle: "italic",
                fontSize: 28,
                fontWeight: 500,
                color: T.accent,
              }}
            >
              §
            </span>
            <h2
              style={{
                fontFamily: T.fontDisplay,
                fontSize: 32,
                lineHeight: 1.05,
                fontWeight: 500,
                fontStyle: "italic",
                letterSpacing: -0.5,
                margin: 0,
                color: T.ink,
              }}
            >
              {trimmed.slice(0, -1)}
            </h2>
          </div>,
        );
        i++;
        continue;
      }

      // Paragraph (with dropcap on first)
      const isFirst = !firstParagraphRendered;
      firstParagraphRendered = true;
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          style={{
            fontFamily: T.fontSerif,
            fontSize: 18,
            lineHeight: 1.75,
            color: T.ink,
            margin: "0 0 1.1em",
            textWrap: "pretty" as React.CSSProperties["textWrap"],
          }}
        >
          {isFirst ? (
            <>
              <span
                style={{
                  float: "left",
                  fontFamily: T.fontDisplay,
                  fontSize: 96,
                  lineHeight: 0.78,
                  fontWeight: 600,
                  color: T.accent,
                  paddingRight: 12,
                  paddingTop: 8,
                  fontStyle: "italic",
                }}
              >
                {raw[0]}
              </span>
              {renderInline(raw.slice(1))}
            </>
          ) : (
            renderInline(raw)
          )}
        </p>,
      );
      i++;
    }
    return blocks;
  };

  const reviseDate = "Mar '26";
  const exerciseTopic = lesson.title;

  // Margin notes: render whatever applies; the column may be sparse.
  const marginNotes: { label: string; text: string }[] = [];
  if (DiagramComponent !== undefined) {
    marginNotes.push({
      label: "Figure",
      text: `A diagram appears in this section. Consult it alongside the prose.`,
    });
  }
  if (lesson.realWorldExamples && lesson.realWorldExamples.length > 0) {
    const ex = lesson.realWorldExamples[0];
    marginNotes.push({
      label: "In the wild",
      text: `${ex.company}: ${ex.takeaway}`,
    });
  }
  if (nextLesson) {
    marginNotes.push({
      label: "Up next",
      text: `§${toRoman(lessonIndex + 2)}. ${nextLesson.title}.`,
    });
  }

  return (
    <div
      className="lesson-root"
      style={{
        background: T.paper,
        color: T.ink,
        fontFamily: T.fontSerif,
        minHeight: "100vh",
      }}
    >
      <div className="lesson-page" style={{ maxWidth: 1440, margin: "0 auto" }}>
      {/* Folio */}
      <div
        className="lesson-folio"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          padding: "16px 16px",
          borderBottom: `0.5px solid ${T.ink}`,
          ...monoLabel,
          color: T.inkSoft,
        }}
      >
        <div
          onClick={() => onNavigate({ course: courseId, module: moduleId })}
          style={{ cursor: "pointer", textAlign: "left" }}
        >
          ← {course.title} · Module {toRoman(moduleId).toUpperCase()}
        </div>
        <div style={{ textAlign: "center" }}>PM Academy</div>
        <div style={{ textAlign: "right" }}>
          Section {lessonNumeral} of {toRoman(mod.lessons.length)}
        </div>
      </div>

      {/* Header spread */}
      <div
        className="lesson-header"
        style={{
          padding: "48px 16px 32px",
          borderBottom: `0.5px solid ${T.ink}`,
        }}
      >
        <div
          className="lesson-header-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "260px 720px",
            gap: 64,
            alignItems: "end",
            justifyContent: "start",
          }}
        >
          <div>
            <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2.5, color: T.accent, marginBottom: 12 }}>
              Module {toRoman(moduleId).toUpperCase()} · Section {lessonNumeral}
            </div>
            <div
              className="lesson-numeral"
              style={{
                fontFamily: T.fontDisplay,
                fontSize: 200,
                lineHeight: 0.82,
                fontWeight: 500,
                color: T.accent,
                fontStyle: "italic",
                letterSpacing: -8,
              }}
            >
              {lessonNumeral}.
            </div>
            <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2, color: T.inkMute, marginTop: 16 }}>
              {domain ? `Tailored for ${domain.toLowerCase()}` : `${mod.title}`}
            </div>
          </div>
          <div>
            <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2, color: T.inkMute, marginBottom: 12 }}>
              On the work
            </div>
            <h1
              className="lesson-h1"
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(40px, 7vw, 92px)",
                lineHeight: 0.92,
                letterSpacing: -2.5,
                fontWeight: 500,
                margin: "0 0 24px",
                textWrap: "balance" as React.CSSProperties["textWrap"],
                color: T.ink,
              }}
            >
              {lesson.title}
            </h1>
            <p
              className="lesson-deck"
              style={{
                fontFamily: T.fontSerif,
                fontSize: 22,
                lineHeight: 1.45,
                fontStyle: "italic",
                color: T.inkSoft,
                margin: 0,
                maxWidth: 640,
                textWrap: "pretty" as React.CSSProperties["textWrap"],
              }}
            >
              {lesson.summary}
            </p>
            <div
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                marginTop: 24,
                ...monoLabel,
                fontSize: 10,
                letterSpacing: 1.5,
                color: T.inkMute,
              }}
            >
              <span>7 min read</span>
              <span>·</span>
              <span>Last revised {reviseDate}</span>
              {isCompleted && (
                <>
                  <span>·</span>
                  <span style={{ color: T.success }}>reviewed ✓</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body grid */}
      <div
        className="lesson-body"
        style={{
          display: "grid",
          gridTemplateColumns: "260px 720px 240px",
          gap: 64,
          padding: "48px 16px 32px",
          justifyContent: "start",
        }}
      >
        {/* Spine */}
        <div
          className="lesson-spine"
          style={{
            ...monoLabel,
            fontSize: 10,
            letterSpacing: 2,
            color: T.inkMute,
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            paddingTop: 8,
          }}
        >
          PM Academy / Module {toRoman(moduleId).toUpperCase()} / §{lessonNumeral}
        </div>

        {/* Article column */}
        <article className="lesson-article">
          {/* Inline margin notes (mobile only) */}
          {marginNotes.length > 0 && (
            <div className="lesson-inline-notes" style={{ display: "none" }}>
              {marginNotes.map((n, i) => (
                <aside
                  key={i}
                  style={{
                    background: T.paperDeep,
                    padding: "14px 16px",
                    margin: "0 0 20px",
                    borderLeft: `2px solid ${T.accent}`,
                  }}
                >
                  <div
                    style={{
                      ...monoLabel,
                      fontSize: 9,
                      letterSpacing: 1.5,
                      color: T.accent,
                      marginBottom: 4,
                    }}
                  >
                    {n.label}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontStyle: "italic",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: T.inkSoft,
                    }}
                  >
                    {n.text}
                  </div>
                </aside>
              ))}
            </div>
          )}

          {!isPersonalized && !isGuest && course.supportsTailoring && tailoringState === "pending" && (
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                color: T.inkMute,
                fontSize: 14,
                marginBottom: 20,
              }}
            >
              Tailoring this lesson for your role…
            </div>
          )}

          {!isPersonalized && !isGuest && course.supportsTailoring && tailoringState === "failed" && (
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                color: T.inkMute,
                fontSize: 14,
                marginBottom: 20,
              }}
            >
              Tailoring failed for this lesson. Showing the standard version.
            </div>
          )}

          {/* Fallback: diagram at top if no inline marker */}
          {DiagramComponent && !contentText.includes("[diagram]") && (
            <div
              style={{
                borderRadius: 8,
                overflow: "hidden",
                border: `0.5px solid ${T.rule}`,
                margin: "0 0 28px",
              }}
            >
              <DiagramComponent />
            </div>
          )}

          {renderLessonContent(contentText)}

          {/* Real-world examples */}
          {!isPersonalized && lesson.realWorldExamples && lesson.realWorldExamples.length > 0 && (
            <>
              {lesson.realWorldExamples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    background: T.paperDeep,
                    padding: "24px 28px",
                    marginTop: 32,
                    borderTop: `2px solid ${T.ink}`,
                  }}
                >
                  <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2.5, color: T.accent, marginBottom: 8 }}>
                    In the wild · A note from {ex.company}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontDisplay,
                      fontSize: 24,
                      fontStyle: "italic",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      marginBottom: 10,
                      color: T.ink,
                    }}
                  >
                    {ex.title}
                  </div>
                  <p
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 16,
                      lineHeight: 1.7,
                      color: T.inkSoft,
                      margin: 0,
                    }}
                  >
                    {ex.story}
                  </p>
                  <p
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 12,
                      letterSpacing: 1,
                      color: T.inkMute,
                      fontStyle: "italic",
                      margin: "12px 0 0",
                      textTransform: "uppercase",
                    }}
                  >
                    Takeaway · {ex.takeaway}
                  </p>
                </div>
              ))}
            </>
          )}

          {/* Exercise */}
          {exerciseText && (
            <div
              style={{
                marginTop: 48,
                padding: "28px 0",
                borderTop: `2px solid ${T.ink}`,
                borderBottom: `0.5px solid ${T.ink}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 11,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: T.accent,
                  }}
                >
                  ✎ Exercise
                </span>
                <div style={{ flex: 1, height: 1, borderBottom: `0.5px dotted ${T.rule}` }} />
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 10,
                    letterSpacing: 1.5,
                    color: T.inkMute,
                    textTransform: "uppercase",
                  }}
                >
                  ~15 min · Discuss with your tutor
                </span>
              </div>
              <p
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 17,
                  lineHeight: 1.7,
                  color: T.ink,
                  margin: 0,
                  fontStyle: "italic",
                }}
              >
                {exerciseText}
              </p>
              <div
                className="lesson-exercise-cta"
                style={{ display: "flex", gap: 24, marginTop: 18, flexWrap: "wrap" }}
              >
                <button
                  onClick={() =>
                    onOpenCoach({ topic: exerciseTopic, exercise: exerciseText })
                  }
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 11,
                    letterSpacing: 1.8,
                    textTransform: "uppercase",
                    background: T.ink,
                    color: T.paper,
                    border: "none",
                    padding: "12px 22px",
                    cursor: "pointer",
                  }}
                >
                  Discuss with your tutor →
                </button>
                <button
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 11,
                    letterSpacing: 1.8,
                    textTransform: "uppercase",
                    background: "transparent",
                    color: T.ink,
                    border: `0.5px solid ${T.ink}`,
                    padding: "12px 22px",
                    cursor: "pointer",
                  }}
                >
                  Save for later
                </button>
              </div>
            </div>
          )}

          {/* Footer rail */}
          <div
            style={{
              marginTop: 36,
              paddingTop: 18,
              borderTop: `0.5px solid ${T.rule}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {isCompleted ? (
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  fontSize: 15,
                  color: T.success,
                }}
              >
                reviewed ✓
              </span>
            ) : (
              <button
                onClick={() => onMarkComplete(lessonId)}
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 15,
                  fontStyle: "italic",
                  color: T.inkSoft,
                  background: "transparent",
                  border: `0.5px solid ${T.rule}`,
                  padding: "10px 18px",
                  cursor: "pointer",
                  borderRadius: 2,
                }}
              >
                Mark as reviewed ✓
              </button>
            )}
            {nextLesson ? (
              <span
                onClick={() => onNavigate({ course: courseId, lesson: nextLesson.id })}
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 16,
                  color: T.accent,
                  fontStyle: "italic",
                  cursor: "pointer",
                }}
              >
                Next · §{toRoman(lessonIndex + 2)}. {nextLesson.title} →
              </span>
            ) : (
              <span
                onClick={() => onNavigate({ course: courseId, module: moduleId })}
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 16,
                  color: T.accent,
                  fontStyle: "italic",
                  cursor: "pointer",
                }}
              >
                Back to module →
              </span>
            )}
          </div>
        </article>

        {/* Margin notes column */}
        <aside
          className="lesson-aside"
          style={{
            position: "relative",
            borderLeft: `0.5px solid ${T.rule}`,
            paddingLeft: 24,
            paddingTop: 8,
          }}
        >
          {marginNotes.map((n, i) => (
            <div key={i} style={{ marginBottom: 32 }}>
              <div
                style={{
                  ...monoLabel,
                  fontSize: 9,
                  letterSpacing: 2,
                  color: T.accent,
                  marginBottom: 6,
                }}
              >
                {n.label}
              </div>
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 14,
                  fontStyle: "italic",
                  lineHeight: 1.55,
                  color: T.inkSoft,
                  textWrap: "pretty" as React.CSSProperties["textWrap"],
                }}
              >
                {n.text}
              </div>
            </div>
          ))}

          {video && (
            <div
              style={{
                marginTop: marginNotes.length > 0 ? 16 : 0,
                paddingTop: marginNotes.length > 0 ? 16 : 0,
                borderTop: marginNotes.length > 0 ? `0.5px solid ${T.rule}` : "none",
              }}
            >
              <div style={{ ...monoLabel, fontSize: 9, letterSpacing: 2, color: T.accent, marginBottom: 8 }}>
                ▸ Recommended viewing
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  style={{
                    background: T.paperDeep,
                    padding: 14,
                    transition: "outline 200ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.outline = `1px solid ${T.accent}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.outline = "none";
                  }}
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    style={{
                      width: "100%",
                      display: "block",
                      height: 92,
                      objectFit: "cover",
                      marginBottom: 10,
                    }}
                  />
                  <div
                    style={{
                      fontFamily: T.fontDisplay,
                      fontSize: 17,
                      fontWeight: 500,
                      lineHeight: 1.2,
                      marginBottom: 4,
                      color: T.ink,
                    }}
                  >
                    {video.title}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 12,
                      fontStyle: "italic",
                      color: T.inkMute,
                    }}
                  >
                    {video.source}
                  </div>
                </div>
              </a>
            </div>
          )}
        </aside>
      </div>

      {/* Colophon */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "12px 16px 24px",
          ...monoLabel,
          fontSize: 10,
          letterSpacing: 2,
          color: T.inkMute,
        }}
      >
        <span>PM Academy</span>
        <span>· · ·</span>
        <span>End of section</span>
      </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .lesson-folio { padding: 12px 24px !important; font-size: 9px !important; }
          .lesson-folio > div:nth-child(2) { display: none; }
          .lesson-header { padding: 32px 24px 24px !important; }
          .lesson-header-grid { grid-template-columns: 1fr !important; gap: 16px !important; align-items: start !important; }
          .lesson-numeral { font-size: 120px !important; }
          .lesson-body { grid-template-columns: 1fr !important; gap: 24px !important; padding: 32px 24px !important; }
          .lesson-spine { display: none !important; }
          .lesson-aside { display: none !important; }
          .lesson-inline-notes { display: block !important; }
        }
        @media (max-width: 640px) {
          .lesson-folio { padding: 10px 18px !important; }
          .lesson-header { padding: 24px 20px 20px !important; }
          .lesson-numeral { font-size: 96px !important; }
          .lesson-h1 { font-size: 38px !important; line-height: 1 !important; letter-spacing: -1 !important; }
          .lesson-deck { font-size: 16px !important; }
          .lesson-body { padding: 24px 20px !important; }
          .lesson-exercise-cta button { flex: 1; }
        }
      `}</style>
    </div>
  );
}
