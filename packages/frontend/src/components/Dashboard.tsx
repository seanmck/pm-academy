import React from "react";
import { quizKey } from "@pm-academy/shared";
import type {
  Course,
  PersonalizedContent,
  CaseStudyProgress,
  CaseStudyTierId,
} from "@pm-academy/shared";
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

interface DashboardProps {
  course: Course;
  profile: { domain: string | null } | null;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  personalizingCount: number;
  caseStudyProgress: CaseStudyProgress[];
  onNavigate: (view: ViewState) => void;
  onChangeDomain?: () => void;
}

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN"];

const TIER_COLORS: Record<string, string> = {
  foundations: "#C4816E",
  intermediate: "#8DAF96",
  advanced: "#8295AD",
};

export default function Dashboard({
  course,
  profile,
  progress,
  personalizedContent,
  personalizingCount,
  caseStudyProgress,
  onNavigate,
  onChangeDomain,
}: DashboardProps) {
  const courseLessonIds = new Set(
    course.modules.flatMap((m) => m.lessons.map((l) => l.id))
  );
  const totalLessons = courseLessonIds.size;
  const completedLessons = Object.entries(progress).filter(
    ([id, p]) => p.completed && courseLessonIds.has(id)
  ).length;
  const personalizing = profile?.domain && personalizingCount < totalLessons;

  // Count quizzes done in this course
  const quizzesDone = course.modules.filter(
    (mod) => progress[quizKey(course.id, mod.id)]?.quizScore != null
  ).length;

  const courseCaseStudyTiers = course.caseStudyTiers ?? [];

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

        {/* Breadcrumb */}
        <div
          onClick={() => onNavigate("catalog")}
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            color: T.accentDark,
            cursor: "pointer",
            marginBottom: 24,
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.textDecoration = "none";
          }}
        >
          ← Catalog
        </div>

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
            {course.title}
          </h1>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              fontStyle: "italic",
              color: T.inkMuted,
            }}
          >
            {course.description}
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

        {/* Module list with case study cards */}
        {course.modules.map((mod, i) => {
          const moduleLessons = mod.lessons;
          const completedInModule = moduleLessons.filter(
            (l) => progress[l.id]?.completed
          ).length;
          const quizProgress = progress[quizKey(course.id, mod.id)];

          const statusText =
            completedInModule === 0
              ? "not yet started"
              : `${completedInModule} of ${moduleLessons.length} reviewed`;
          const examText =
            quizProgress?.quizScore != null
              ? ` · exam ${quizProgress.quizScore}/${quizProgress.quizTotal}`
              : "";

          // Check if a case study should appear after this module
          const caseStudyAfter = courseCaseStudyTiers.find(
            (tier) =>
              tier.prerequisiteModules[tier.prerequisiteModules.length - 1] === mod.id
          );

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
                onClick={() => onNavigate({ course: course.id, module: mod.id })}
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

              {/* Case study card after this module */}
              {caseStudyAfter && (() => {
                const tier = caseStudyAfter;
                const tierColor = TIER_COLORS[tier.id] || T.accentDark;

                // Check unlock: all lessons in prerequisite modules must be complete
                const prereqLessons = course.modules
                  .filter((m) => tier.prerequisiteModules.includes(m.id))
                  .flatMap((m) => m.lessons);
                const prereqCompleted = prereqLessons.filter(
                  (l) => progress[l.id]?.completed
                ).length;
                const isUnlocked = prereqCompleted === prereqLessons.length;

                // Check completion
                const tierCompletions = caseStudyProgress.filter(
                  (p) => p.tierId === tier.id && p.completed
                );
                const isCompleted = tierCompletions.length > 0;

                // Collect demonstrated competencies
                const allCompetencies = tierCompletions.flatMap(
                  (p) => p.competenciesDemonstrated
                );
                const uniqueCompetencies = [...new Set(allCompetencies)];

                return (
                  <div style={{ padding: "12px 0" }}>
                    <div
                      style={{
                        height: 0.5,
                        background: T.paperRule,
                        marginBottom: 12,
                      }}
                    />
                    <div
                      onClick={isUnlocked ? () => onNavigate({ course: course.id, caseStudy: tier.id }) : undefined}
                      style={{
                        background: isUnlocked ? `${tierColor}08` : T.paperAlt,
                        border: `1px solid ${isUnlocked ? `${tierColor}30` : T.paperRule}`,
                        borderRadius: 10,
                        padding: "16px 20px",
                        cursor: isUnlocked ? "pointer" : "default",
                        opacity: isUnlocked ? 1 : 0.6,
                        transition: "background 150ms ease, border-color 150ms ease",
                      }}
                      onMouseEnter={(e) => {
                        if (isUnlocked) {
                          e.currentTarget.style.background = `${tierColor}14`;
                          e.currentTarget.style.borderColor = `${tierColor}50`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (isUnlocked) {
                          e.currentTarget.style.background = `${tierColor}08`;
                          e.currentTarget.style.borderColor = `${tierColor}30`;
                        }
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
                          <div
                            style={{
                              fontFamily: T.fontSans,
                              fontSize: 10,
                              letterSpacing: 1.5,
                              color: isUnlocked ? tierColor : T.inkMuted,
                              textTransform: "uppercase" as const,
                              marginBottom: 4,
                            }}
                          >
                            CASE STUDY
                          </div>
                          <div
                            style={{
                              fontFamily: T.fontSerif,
                              fontSize: 17,
                              fontWeight: 500,
                              color: isUnlocked ? T.ink : T.inkMuted,
                            }}
                          >
                            {tier.title}
                          </div>
                        </div>
                        <div
                          style={{
                            fontFamily: T.fontSerif,
                            fontSize: 12,
                            fontStyle: "italic",
                            color: isCompleted
                              ? T.success
                              : isUnlocked
                                ? tierColor
                                : T.inkMuted,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {isCompleted
                            ? "completed"
                            : isUnlocked
                              ? "ready to begin"
                              : `${prereqCompleted}/${prereqLessons.length} lessons complete`}
                        </div>
                      </div>

                      {/* Show competencies for completed case studies */}
                      {isCompleted && uniqueCompetencies.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 4,
                            marginTop: 10,
                          }}
                        >
                          {uniqueCompetencies.map((comp) => (
                            <span
                              key={comp}
                              style={{
                                fontFamily: T.fontSans,
                                fontSize: 9,
                                color: T.success,
                                background: T.successLight,
                                borderRadius: 10,
                                padding: "2px 8px",
                              }}
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Lock indicator for locked state */}
                      {!isUnlocked && (
                        <div
                          style={{
                            fontFamily: T.fontSerif,
                            fontSize: 12,
                            fontStyle: "italic",
                            color: T.inkMuted,
                            marginTop: 6,
                          }}
                        >
                          Unlocks after Modules {tier.prerequisiteModules.join(", ")}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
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
