import React from "react";
import { COURSE_DATA } from "@pm-academy/shared";
import type { PersonalizedContent } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

interface DashboardProps {
  profile: { domain: string | null } | null;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  personalizingCount: number;
  onNavigate: (view: ViewState) => void;
  onChangeDomain: () => void;
}

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];

export default function Dashboard({
  profile,
  progress,
  personalizedContent,
  personalizingCount,
  onNavigate,
  onChangeDomain,
}: DashboardProps) {
  const totalLessons = 15;
  const completedLessons = Object.values(progress).filter(
    (p) => p.completed
  ).length;
  const completionPct = Math.round((completedLessons / totalLessons) * 100);
  const personalizing = profile?.domain && personalizingCount < totalLessons;

  // Count quizzes done
  const quizzesDone = COURSE_DATA.filter(
    (mod) => progress[`quiz-${mod.id}`]?.quizScore != null
  ).length;

  return (
    <div
      style={{
        background: T.paperAlt,
        minHeight: "100vh",
        padding: "40px 24px",
      }}
    >
      {/* Content card */}
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "48px 40px 48px 100px",
          position: "relative",
        }}
      >
        {/* Margin line */}
        <div
          className="margin-line"
          style={{
            position: "absolute",
            left: 72,
            top: 0,
            bottom: 0,
            width: 1.5,
            background: T.marginLine,
            opacity: 0.6,
          }}
        />

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 11,
              letterSpacing: 2,
              color: T.inkMuted,
              textTransform: "uppercase" as const,
              marginBottom: 8,
            }}
          >
            PM ACADEMY
          </div>
          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 28,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 6px",
            }}
          >
            Product Management Foundations
          </h1>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              fontStyle: "italic",
              color: T.inkMuted,
            }}
          >
            A self-paced syllabus in five modules
          </div>
        </div>

        {/* Domain card */}
        {profile && profile.domain && (
          <div
            style={{
              background: T.paperAlt,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: 16,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1.5,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 4,
              }}
            >
              TAILORED FOR
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 13,
                  color: T.inkLight,
                }}
              >
                {profile.domain}
              </div>
              <span
                onClick={onChangeDomain}
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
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
                Change
              </span>
            </div>
          </div>
        )}

        {/* Personalizing progress */}
        {personalizing && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 13,
                fontStyle: "italic",
                color: T.inkMuted,
              }}
            >
              Tailoring your syllabus — {personalizingCount} of {totalLessons} sections prepared
            </div>
          </div>
        )}

        {/* Overall progress */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 13,
              fontStyle: "italic",
              color: T.inkMuted,
            }}
          >
            {completedLessons} of {totalLessons} sections reviewed
            {quizzesDone > 0 && ` · ${quizzesDone} exam${quizzesDone !== 1 ? "s" : ""} taken`}
          </div>
        </div>

        {/* Module list */}
        {COURSE_DATA.map((mod, i) => {
          const moduleLessons = mod.lessons;
          const completedInModule = moduleLessons.filter(
            (l) => progress[l.id]?.completed
          ).length;
          const quizKey = `quiz-${mod.id}`;
          const quizProgress = progress[quizKey];

          const statusText =
            completedInModule === 0
              ? "not yet started"
              : `${completedInModule} of ${moduleLessons.length} reviewed`;
          const examText =
            quizProgress?.quizScore != null
              ? ` · exam ${quizProgress.quizScore}/${quizProgress.quizTotal}`
              : "";

          return (
            <div key={mod.id}>
              {i > 0 && (
                <div
                  style={{
                    height: 0.5,
                    background: T.paperRule,
                  }}
                />
              )}
              <div
                onClick={() => onNavigate({ module: mod.id })}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  cursor: "pointer",
                  transition: "background 150ms ease",
                  borderRadius: 6,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = T.paperAlt;
                  const numEl = e.currentTarget.querySelector("[data-margin-num]") as HTMLElement | null;
                  if (numEl) numEl.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  const numEl = e.currentTarget.querySelector("[data-margin-num]") as HTMLElement | null;
                  if (numEl) numEl.style.opacity = "0.45";
                }}
              >
                {/* Module number in margin */}
                <div
                  data-margin-num
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: T.fontSerif,
                    fontSize: 20,
                    fontWeight: 500,
                    textAlign: "right" as const,
                    width: 28,
                    color: MODULE_COLORS[i],
                    opacity: 0.45,
                    transition: "opacity 150ms ease",
                  }}
                >
                  {mod.id}
                </div>

                {/* Module info */}
                <div>
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 10,
                      letterSpacing: 1.5,
                      color: T.inkMuted,
                      textTransform: "uppercase" as const,
                      marginBottom: 4,
                    }}
                  >
                    MODULE {MODULE_WORDS[i]}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 20,
                      fontWeight: 500,
                      color: T.ink,
                    }}
                  >
                    {mod.title}
                  </div>
                </div>

                {/* Completion status */}
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 13,
                    fontStyle: "italic",
                    color: T.inkMuted,
                    whiteSpace: "nowrap",
                    marginLeft: 16,
                  }}
                >
                  {statusText}{examText}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>
    </div>
  );
}
