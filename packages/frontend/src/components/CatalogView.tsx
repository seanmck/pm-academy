import React from "react";
import type { Course, CaseStudyTierId } from "@pm-academy/shared";
import { T } from "../theme";

type ViewState =
  | "onboarding"
  | "catalog"
  | { course: string }
  | { course: string; module: number }
  | { course: string; lesson: string }
  | { course: string; quiz: number }
  | { course: string; caseStudy: CaseStudyTierId }
  | { course: string; simulation: string };

interface CatalogViewProps {
  catalog: Course[];
  progress: Record<
    string,
    { completed: boolean; quizScore?: number; quizTotal?: number }
  >;
  onNavigate: (view: ViewState) => void;
}

interface CourseStats {
  totalLessons: number;
  completedLessons: number;
  started: boolean;
  completed: boolean;
}

function getCourseStats(
  course: Course,
  progress: CatalogViewProps["progress"],
): CourseStats {
  const lessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const totalLessons = lessonIds.length;
  const completedLessons = lessonIds.filter(
    (id) => progress[id]?.completed,
  ).length;
  return {
    totalLessons,
    completedLessons,
    started: completedLessons > 0,
    completed: totalLessons > 0 && completedLessons === totalLessons,
  };
}

export default function CatalogView({
  catalog,
  progress,
  onNavigate,
}: CatalogViewProps) {
  // Group courses by category, preserving discovery order within each group
  const grouped = new Map<string, Course[]>();
  for (const course of catalog) {
    const list = grouped.get(course.category) ?? [];
    list.push(course);
    grouped.set(course.category, list);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => a.order - b.order);
  }

  // Aggregate stats across the whole catalog
  let totalLessons = 0;
  let totalCompletedLessons = 0;
  let coursesStarted = 0;
  let coursesCompleted = 0;
  for (const course of catalog) {
    const stats = getCourseStats(course, progress);
    totalLessons += stats.totalLessons;
    totalCompletedLessons += stats.completedLessons;
    if (stats.started) coursesStarted += 1;
    if (stats.completed) coursesCompleted += 1;
  }

  const summaryParts: string[] = [];
  summaryParts.push(
    `${coursesStarted} of ${catalog.length} course${catalog.length !== 1 ? "s" : ""} started`,
  );
  if (coursesCompleted > 0) {
    summaryParts.push(`${coursesCompleted} completed`);
  }
  if (totalLessons > 0) {
    summaryParts.push(
      `${totalCompletedLessons} of ${totalLessons} sections reviewed`,
    );
  }
  const summaryLine = summaryParts.join(" · ");

  // Running course number across the catalog (for the margin numerals)
  let runningNumber = 0;

  return (
    <div
      style={{
        background: T.paperAlt,
        minHeight: "100vh",
        padding: "40px 24px",
      }}
    >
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
        <div style={{ marginBottom: 28 }}>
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
            Catalog
          </h1>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              fontStyle: "italic",
              color: T.inkMuted,
            }}
          >
            {summaryLine}
          </div>
        </div>

        {/* Categories */}
        {Array.from(grouped.entries()).map(([category, courses], catIdx) => (
          <div key={category} style={{ marginTop: catIdx === 0 ? 16 : 32 }}>
            {/* Category label */}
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
              {category}
            </div>
            <div
              style={{
                height: 0.5,
                background: T.paperRule,
                marginBottom: 4,
              }}
            />

            {courses.map((course) => {
              runningNumber += 1;
              const stats = getCourseStats(course, progress);

              const statusText = stats.completed
                ? "completed"
                : stats.started
                  ? `${stats.completedLessons} of ${stats.totalLessons} reviewed`
                  : "not yet started";
              const statusColor = stats.completed
                ? T.success
                : stats.started
                  ? T.accentDark
                  : T.inkMuted;

              const numberLabel = runningNumber;

              return (
                <div
                  key={course.id}
                  onClick={() => onNavigate({ course: course.id })}
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "18px 0",
                    cursor: "pointer",
                    borderRadius: 6,
                    transition: "background 150ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = T.paperAlt;
                    const numEl = e.currentTarget.querySelector(
                      "[data-margin-num]",
                    ) as HTMLElement | null;
                    if (numEl) numEl.style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    const numEl = e.currentTarget.querySelector(
                      "[data-margin-num]",
                    ) as HTMLElement | null;
                    if (numEl) numEl.style.opacity = "0.45";
                  }}
                >
                  {/* Course number in margin */}
                  <div
                    data-margin-num
                    style={{
                      position: "absolute",
                      left: -44,
                      fontFamily: T.fontSerif,
                      fontSize: 18,
                      fontWeight: 500,
                      textAlign: "right" as const,
                      width: 28,
                      color: course.color,
                      opacity: 0.45,
                      transition: "opacity 150ms ease",
                    }}
                  >
                    {numberLabel}
                  </div>

                  {/* Course title + description */}
                  <div style={{ flex: 1, paddingRight: 16 }}>
                    <div
                      style={{
                        fontFamily: T.fontSerif,
                        fontSize: 18,
                        fontWeight: 500,
                        color: T.ink,
                        marginBottom: 2,
                      }}
                    >
                      {course.title}
                    </div>
                    <div
                      style={{
                        fontFamily: T.fontSerif,
                        fontSize: 13,
                        fontStyle: "italic",
                        color: T.inkMuted,
                        lineHeight: 1.5,
                      }}
                    >
                      {course.description}
                    </div>
                  </div>

                  {/* Progress status */}
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      fontStyle: "italic",
                      color: statusColor,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {statusText}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>
    </div>
  );
}
