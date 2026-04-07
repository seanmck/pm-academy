import React, { useState } from "react";
import { findModule, quizKey } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";

// Transit-map prototype palette — scoped to this file for now.
const TRANSIT = {
  paper: "#F5F1E8", // aged map cream
  paperEdge: "#EBE5D4",
  ink: "#15171A", // near-black
  inkSoft: "#5A5E66",
  inkMuted: "#8A8E96",
  rule: "#1A1C20",
  white: "#FFFFFF",
  // Classic London Underground line colors
  lines: [
    "#DC241F", // Central — red
    "#003688", // Piccadilly — dark blue
    "#00782A", // District — green
    "#FFD329", // Circle — yellow
    "#0098D4", // Victoria — light blue
  ],
  fontSans:
    "'Inter Tight', -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];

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
  onOpenCoach: (context?: { topic?: string; exercise?: string }) => void;
}

export default function ModuleView({
  courseId,
  moduleId,
  progress,
  personalizedContent,
  onNavigate,
}: ModuleViewProps) {
  const mod = findModule(courseId, moduleId)!;
  const quizProgress = progress[quizKey(courseId, mod.id)];
  const personalizedIds = new Set(personalizedContent.map((p) => p.lessonId));
  const modIndex = mod.id - 1;
  const lineColor = TRANSIT.lines[modIndex % TRANSIT.lines.length];
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  // Geometry for the "line" running through the lessons
  const STATION_X = 64; // px from card's left padding
  const LINE_WIDTH = 14;

  return (
    <div
      style={{
        background: TRANSIT.paper,
        minHeight: "100vh",
        padding: "40px 24px",
        fontFamily: TRANSIT.fontSans,
        color: TRANSIT.ink,
      }}
    >
      <style>{`
        .tm-lesson:hover .tm-lesson-title { text-decoration: underline; }
        .tm-link:hover { text-decoration: underline; }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {/* Breadcrumb */}
        <button
          className="tm-link"
          onClick={() => onNavigate({ course: courseId })}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            color: TRANSIT.ink,
            fontFamily: TRANSIT.fontSans,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          ← Syllabus
        </button>

        {/* Full-bleed destination-board header */}
        <div
          style={{
            background: lineColor,
            color: TRANSIT.white,
            padding: "32px 36px 36px",
            border: `4px solid ${TRANSIT.rule}`,
            position: "relative",
            display: "flex",
            alignItems: "stretch",
            gap: 24,
            marginBottom: 0,
          }}
        >
          {/* Giant module number */}
          <div
            style={{
              fontSize: 180,
              fontWeight: 900,
              lineHeight: 0.78,
              letterSpacing: -8,
              color: TRANSIT.white,
              flexShrink: 0,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {String(mod.id).padStart(2, "0")}
          </div>

          <div
            style={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingTop: 6,
              paddingBottom: 4,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                color: TRANSIT.white,
                opacity: 0.85,
                marginBottom: 8,
                borderBottom: `3px solid ${TRANSIT.white}`,
                paddingBottom: 8,
                display: "inline-block",
                alignSelf: "flex-start",
              }}
            >
              Module {MODULE_WORDS[modIndex]} · Line {mod.id}
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: -1.2,
                lineHeight: 0.95,
                color: TRANSIT.white,
                textTransform: "uppercase",
              }}
            >
              {mod.title}
            </h1>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.5,
                color: TRANSIT.white,
                opacity: 0.92,
                margin: "14px 0 0",
                maxWidth: 520,
                fontWeight: 500,
              }}
            >
              {mod.description}
            </p>
          </div>
        </div>

        {/* The line + stations — joined to header, no top border */}
        <div
          style={{
            background: TRANSIT.white,
            border: `4px solid ${TRANSIT.rule}`,
            borderTop: "none",
            padding: "28px 36px 36px",
            position: "relative",
          }}
        >
          {/* Section label */}
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: TRANSIT.ink,
              marginBottom: 20,
              display: "inline-block",
              background: TRANSIT.ink,
              color: TRANSIT.white,
              padding: "5px 10px",
            }}
          >
            {mod.lessons.length} Stops →
          </div>

          {/* Stations container */}
          <div style={{ position: "relative" }}>
            {/* The line itself */}
            <div
              style={{
                position: "absolute",
                left: STATION_X - LINE_WIDTH / 2,
                top: 18,
                bottom: 18,
                width: LINE_WIDTH,
                background: lineColor,
              }}
            />

            {mod.lessons.map((lesson, idx) => {
              const isCompleted = progress[lesson.id]?.completed;
              const isPersonalized = personalizedIds.has(lesson.id);

              return (
                <div
                  key={lesson.id}
                  className="tm-lesson"
                  onClick={() =>
                    onNavigate({ course: courseId, lesson: lesson.id })
                  }
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "flex-start",
                    padding: "14px 0",
                    cursor: "pointer",
                  }}
                >
                  {/* Station marker */}
                  <div
                    style={{
                      position: "relative",
                      width: STATION_X * 2,
                      flexShrink: 0,
                      display: "flex",
                      justifyContent: "center",
                      paddingTop: 2,
                    }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        background: isCompleted ? lineColor : TRANSIT.white,
                        border: `6px solid ${TRANSIT.rule}`,
                        boxSizing: "border-box",
                        zIndex: 1,
                      }}
                    />
                  </div>

                  {/* Lesson content */}
                  <div style={{ flex: 1, minWidth: 0, paddingRight: 12 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 10,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: 1.5,
                          color: TRANSIT.inkMuted,
                        }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="tm-lesson-title"
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                          color: TRANSIT.ink,
                          letterSpacing: -0.5,
                          textTransform: "uppercase",
                          lineHeight: 1.05,
                        }}
                      >
                        {lesson.title}
                      </span>
                      {isPersonalized && (
                        <span
                          style={{
                            display: "inline-block",
                            background: TRANSIT.ink,
                            color: TRANSIT.white,
                            fontSize: 9,
                            fontWeight: 800,
                            letterSpacing: 1,
                            textTransform: "uppercase",
                            padding: "3px 7px",
                          }}
                        >
                          Tailored
                        </span>
                      )}
                      {isCompleted && (
                        <span
                          style={{
                            display: "inline-block",
                            border: `2px solid ${lineColor}`,
                            color: lineColor,
                            fontSize: 9,
                            fontWeight: 800,
                            letterSpacing: 1,
                            textTransform: "uppercase",
                            padding: "1px 6px",
                          }}
                        >
                          ✓ Visited
                        </span>
                      )}
                    </div>
                    {lesson.summary && (
                      <div
                        style={{
                          fontSize: 14,
                          lineHeight: 1.5,
                          color: TRANSIT.inkSoft,
                          marginTop: 4,
                        }}
                      >
                        {lesson.summary}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Interchange station: the exam */}
            <div
              onClick={() => onNavigate({ course: courseId, quiz: moduleId })}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "flex-start",
                padding: "18px 0 4px",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: STATION_X * 2,
                  flexShrink: 0,
                  display: "flex",
                  justifyContent: "center",
                  paddingTop: 2,
                }}
              >
                {/* Interchange marker — larger, white-filled, black-ringed */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: TRANSIT.white,
                    border: `8px solid ${TRANSIT.rule}`,
                    boxSizing: "border-box",
                    zIndex: 1,
                  }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: TRANSIT.inkMuted,
                    marginBottom: 4,
                  }}
                >
                  Interchange · Module exam
                </div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    color: TRANSIT.ink,
                    textTransform: "uppercase",
                    letterSpacing: -0.6,
                    lineHeight: 1,
                  }}
                >
                  {quizProgress?.quizScore != null
                    ? `Retake — ${quizProgress.quizScore}/${quizProgress.quizTotal}`
                    : "Begin Exam →"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Further reading — collapsible */}
        {mod.resources.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <button
              onClick={() => setResourcesExpanded((v) => !v)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: TRANSIT.fontSans,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: TRANSIT.ink,
                textTransform: "uppercase",
              }}
              aria-expanded={resourcesExpanded}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 14,
                  height: 14,
                  background: lineColor,
                  color: TRANSIT.white,
                  textAlign: "center",
                  lineHeight: "14px",
                  fontSize: 10,
                }}
              >
                {resourcesExpanded ? "−" : "+"}
              </span>
              Further reading ({mod.resources.length})
            </button>

            {resourcesExpanded && (
              <div style={{ marginTop: 14 }}>
                {mod.resources.map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tm-link"
                    style={{
                      display: "block",
                      padding: "12px 0",
                      borderTop: `2px solid ${TRANSIT.rule}`,
                      borderBottom:
                        idx === mod.resources.length - 1
                          ? `2px solid ${TRANSIT.rule}`
                          : "none",
                      textDecoration: "none",
                      color: TRANSIT.ink,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 10,
                      }}
                    >
                      <span
                        style={{
                          background: lineColor,
                          color: TRANSIT.white,
                          fontSize: 9,
                          fontWeight: 800,
                          letterSpacing: 1,
                          textTransform: "uppercase",
                          padding: "3px 7px",
                        }}
                      >
                        {resource.type === "book" ? "Book" : "Article"}
                      </span>
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: TRANSIT.ink,
                        }}
                      >
                        {resource.title}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: TRANSIT.inkSoft,
                        marginTop: 4,
                      }}
                    >
                      {resource.author}
                    </div>
                    {resource.description && (
                      <div
                        style={{
                          fontSize: 13,
                          color: TRANSIT.inkSoft,
                          marginTop: 4,
                          lineHeight: 1.5,
                        }}
                      >
                        {resource.description}
                      </div>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
