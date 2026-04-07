import React, { useState } from "react";
import { findModule, quizKey } from "@pm-academy/shared";
import type { PersonalizedContent, CaseStudyTierId } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];
const ROMAN = ["i", "ii", "iii", "iv", "v"];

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
  onOpenCoach,
}: ModuleViewProps) {
  const mod = findModule(courseId, moduleId)!;
  const quizProgress = progress[quizKey(courseId, mod.id)];
  const personalizedIds = new Set(personalizedContent.map((p) => p.lessonId));
  const modIndex = mod.id - 1;
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  return (
    <div style={{ background: T.paperAlt, minHeight: "100vh", padding: "40px 24px" }}>
      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>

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
            width: 1.5,
            background: T.marginLine,
            opacity: 0.6,
          }}
        />

        {/* Breadcrumb */}
        <div
          onClick={() => onNavigate({ course: courseId })}
          style={{
            color: T.accentDark,
            cursor: "pointer",
            fontSize: 14,
            fontFamily: T.fontSerif,
            marginBottom: 32,
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.textDecoration = "none";
          }}
        >
          ← Syllabus
        </div>

        {/* Module header */}
        <div style={{ marginBottom: 40, position: "relative" }}>
          {/* Large module number in margin */}
          <div
            style={{
              position: "absolute",
              left: -44,
              top: 0,
              fontFamily: T.fontSerif,
              fontSize: 32,
              fontWeight: 500,
              color: MODULE_COLORS[modIndex],
              lineHeight: 1,
              transform: "translateX(-50%)",
            }}
          >
            {mod.id}
          </div>

          {/* "MODULE THREE" label */}
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              letterSpacing: 1.5,
              color: T.inkMuted,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Module {MODULE_WORDS[modIndex]}
          </div>

          {/* Module title */}
          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 24,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 10px",
              lineHeight: 1.3,
            }}
          >
            {mod.title}
          </h1>

          {/* Module description */}
          <p
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              fontSize: 14,
              color: T.inkMuted,
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            {mod.description}
          </p>
        </div>

        {/* Lesson list */}
        <div>
          {mod.lessons.map((lesson, idx) => {
            const isCompleted = progress[lesson.id]?.completed;
            const isPersonalized = personalizedIds.has(lesson.id);

            return (
              <div
                key={lesson.id}
                onClick={() => onNavigate({ course: courseId, lesson: lesson.id })}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 0",
                  borderBottom: `0.5px solid ${T.paperRule}`,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const title = e.currentTarget.querySelector(".lesson-title") as HTMLElement;
                  if (title) title.style.color = T.accentDark;
                }}
                onMouseLeave={(e) => {
                  const title = e.currentTarget.querySelector(".lesson-title") as HTMLElement;
                  if (title) title.style.color = T.ink;
                }}
              >
                {/* Roman numeral in margin */}
                <div
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: T.fontSerif,
                    fontSize: 13,
                    fontWeight: 400,
                    color: T.inkMuted,
                    textAlign: "right",
                    width: 28,
                    transform: "translateX(-50%)",
                  }}
                >
                  {ROMAN[idx] ?? idx + 1}
                </div>

                {/* Lesson title + summary */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    className="lesson-title"
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 14,
                      fontWeight: 500,
                      color: T.ink,
                      transition: "color 150ms ease",
                    }}
                  >
                    {lesson.title}
                  </div>
                  {lesson.summary && (
                    <div
                      style={{
                        fontFamily: T.fontSerif,
                        fontStyle: "italic",
                        fontSize: 13,
                        color: T.inkMuted,
                        marginTop: 4,
                        lineHeight: 1.5,
                      }}
                    >
                      {lesson.summary}
                    </div>
                  )}
                </div>

                {/* Right side status */}
                <div style={{ flexShrink: 0, marginLeft: 16 }}>
                  {isCompleted && !isPersonalized && (
                    <span
                      style={{
                        fontFamily: T.fontSerif,
                        fontStyle: "italic",
                        fontSize: 13,
                        color: T.success,
                      }}
                    >
                      reviewed ✓
                    </span>
                  )}
                  {isPersonalized && (
                    <span
                      style={{
                        fontFamily: T.fontSerif,
                        fontStyle: "italic",
                        fontSize: 13,
                        color: T.accentWarm,
                      }}
                    >
                      tailored
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional resources */}
        {mod.resources.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <button
              onClick={() => setResourcesExpanded((v) => !v)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1.5,
                color: T.inkMuted,
                textTransform: "uppercase",
                marginBottom: resourcesExpanded ? 16 : 0,
              }}
              aria-expanded={resourcesExpanded}
            >
              <span
                style={{
                  display: "inline-block",
                  transform: resourcesExpanded ? "rotate(90deg)" : "rotate(0deg)",
                  transition: "transform 150ms ease",
                  fontSize: 9,
                }}
              >
                ▶
              </span>
              Further reading ({mod.resources.length})
            </button>

            {resourcesExpanded && mod.resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  padding: "12px 0",
                  borderBottom:
                    idx < mod.resources.length - 1
                      ? `0.5px solid ${T.paperRule}`
                      : "none",
                  textDecoration: "none",
                  color: "inherit",
                }}
                onMouseEnter={(e) => {
                  const title = e.currentTarget.querySelector(
                    ".resource-title",
                  ) as HTMLElement;
                  if (title) title.style.color = T.accentDark;
                }}
                onMouseLeave={(e) => {
                  const title = e.currentTarget.querySelector(
                    ".resource-title",
                  ) as HTMLElement;
                  if (title) title.style.color = T.ink;
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: T.fontSerif,
                      fontStyle: "italic",
                      fontSize: 11,
                      color: MODULE_COLORS[modIndex],
                      flexShrink: 0,
                    }}
                  >
                    {resource.type === "book" ? "book" : "article"}
                  </span>
                  <span
                    className="resource-title"
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 14,
                      fontWeight: 500,
                      color: T.ink,
                      transition: "color 150ms ease",
                    }}
                  >
                    {resource.title}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 13,
                    color: T.inkLight,
                    marginTop: 2,
                    paddingLeft: 0,
                  }}
                >
                  {resource.author}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    fontSize: 13,
                    color: T.inkMuted,
                    marginTop: 4,
                    lineHeight: 1.5,
                  }}
                >
                  {resource.description}
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Module exam */}
        <div
          style={{
            background: T.paperAlt,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 8,
            padding: 20,
            marginTop: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Label */}
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 10,
                  letterSpacing: 1.5,
                  color: T.inkMuted,
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Module exam
              </div>

              {/* Details */}
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  fontSize: 13,
                  color: T.inkMuted,
                }}
              >
                {quizProgress?.quizScore != null
                  ? `Score: ${quizProgress.quizScore}/${quizProgress.quizTotal}`
                  : "3 questions"}
              </div>
            </div>

            {/* Text link button */}
            <div
              onClick={() => onNavigate({ course: courseId, quiz: moduleId })}
              style={{
                fontFamily: T.fontSerif,
                fontSize: 14,
                color: T.accentDark,
                cursor: "pointer",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration = "none";
              }}
            >
              {quizProgress?.quizScore != null ? "Retake" : "Begin exam"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
