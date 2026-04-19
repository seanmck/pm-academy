import React, { useState, useMemo } from "react";
import type { Course, CourseDifficulty, CaseStudyTierId } from "@pm-academy/shared";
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

function formatTime(minutes: number): string {
  if (minutes < 60) return `~${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `~${h}h ${m}m` : `~${h}h`;
}

// ── Course Card ───────────────────────────────────────────────────────

function CourseCard({
  course,
  stats,
  onNavigate,
}: {
  course: Course;
  stats: CourseStats;
  onNavigate: (view: ViewState) => void;
}) {
  const pct =
    stats.totalLessons > 0
      ? Math.round((stats.completedLessons / stats.totalLessons) * 100)
      : 0;

  const meta: string[] = [];
  meta.push(
    `${course.modules.length} module${course.modules.length !== 1 ? "s" : ""}`,
  );
  if (course.estimatedMinutes) meta.push(formatTime(course.estimatedMinutes));

  return (
    <div
      onClick={() => onNavigate({ course: course.id })}
      style={{
        position: "relative",
        background: T.paper,
        border: `0.5px solid ${T.paperRule}`,
        borderRadius: 10,
        padding: "24px 20px 20px",
        cursor: "pointer",
        transition: "box-shadow 150ms ease, border-color 150ms ease",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
        e.currentTarget.style.borderColor = T.accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = T.paperRule;
      }}
    >
      {/* Color bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: course.color,
          borderRadius: "10px 10px 0 0",
        }}
      />

      {/* Category + difficulty */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: T.inkMuted,
          }}
        >
          {course.category}
        </div>
        {course.difficulty && (
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              color: T.inkLight,
              background: T.paperAlt,
              borderRadius: 10,
              padding: "2px 8px",
            }}
          >
            {course.difficulty}
          </div>
        )}
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 18,
          fontWeight: 500,
          color: T.ink,
          marginBottom: 4,
        }}
      >
        {course.title}
      </div>

      {/* Description (2 line clamp) */}
      <div
        className="catalog-card-desc"
        style={{
          fontFamily: T.fontSerif,
          fontSize: 13,
          fontStyle: "italic",
          color: T.inkMuted,
          lineHeight: 1.5,
          marginBottom: 12,
        }}
      >
        {course.description}
      </div>

      {/* Meta line */}
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 11,
          color: T.inkLight,
          marginBottom: 8,
        }}
      >
        {meta.join(" · ")}
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 3,
          borderRadius: 2,
          background: T.paperRule,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: stats.completed ? T.success : course.color,
            borderRadius: 2,
            transition: "width 300ms ease",
          }}
        />
      </div>
      {stats.started && (
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            color: stats.completed ? T.success : T.inkMuted,
            marginTop: 4,
          }}
        >
          {stats.completed
            ? "completed"
            : `${stats.completedLessons} of ${stats.totalLessons} reviewed`}
        </div>
      )}
    </div>
  );
}

// ── Filter Chip ───────────────────────────────────────────────────────

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: T.fontSans,
        fontSize: 11,
        border: active ? "none" : `0.5px solid ${T.paperRule}`,
        borderRadius: 14,
        padding: "4px 12px",
        cursor: "pointer",
        background: active ? T.accentDark : T.paperAlt,
        color: active ? T.paper : T.inkLight,
        transition: "all 150ms ease",
      }}
    >
      {label}
    </button>
  );
}

// ── Section Header ────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          color: T.inkMuted,
          textTransform: "uppercase",
          marginBottom: 4,
        }}
      >
        {title}
      </div>
      <div style={{ height: 0.5, background: T.paperRule }} />
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────

export default function CatalogView({
  catalog,
  progress,
  onNavigate,
}: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<CourseDifficulty | null>(null);

  // Derive available difficulties
  const difficulties = useMemo(() => {
    const set = new Set(catalog.map((c) => c.difficulty).filter(Boolean));
    return [...set] as CourseDifficulty[];
  }, [catalog]);

  // Filter courses
  const filteredCatalog = useMemo(() => {
    return catalog.filter((course) => {
      if (difficultyFilter && course.difficulty !== difficultyFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const inTitle = course.title.toLowerCase().includes(q);
        const inDesc = course.description.toLowerCase().includes(q);
        const inTags = course.tags?.some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inDesc && !inTags) return false;
      }
      return true;
    });
  }, [catalog, difficultyFilter, searchQuery]);

  // Group by progress
  const continueLearning: { course: Course; stats: CourseStats }[] = [];
  const notStarted: { course: Course; stats: CourseStats }[] = [];
  const completed: { course: Course; stats: CourseStats }[] = [];

  for (const course of filteredCatalog) {
    const stats = getCourseStats(course, progress);
    if (stats.completed) completed.push({ course, stats });
    else if (stats.started) continueLearning.push({ course, stats });
    else notStarted.push({ course, stats });
  }

  // Aggregate summary
  let totalLessons = 0;
  let totalCompletedLessons = 0;
  for (const course of catalog) {
    const stats = getCourseStats(course, progress);
    totalLessons += stats.totalLessons;
    totalCompletedLessons += stats.completedLessons;
  }

  const hasFilters = searchQuery || difficultyFilter;

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 16,
  } as const;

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
          maxWidth: 960,
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 11,
              letterSpacing: 2,
              color: T.inkMuted,
              textTransform: "uppercase",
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
            {totalCompletedLessons} of {totalLessons} sections reviewed
          </div>
        </div>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            fontStyle: "italic",
            background: T.paper,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 8,
            padding: "10px 16px",
            width: "100%",
            boxSizing: "border-box",
            color: T.ink,
            outline: "none",
            marginBottom: 12,
          }}
        />

        {/* Difficulty filter chips */}
        {difficulties.length > 1 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 24,
            }}
          >
            {difficulties.map((d) => (
              <Chip
                key={d}
                label={d}
                active={difficultyFilter === d}
                onClick={() =>
                  setDifficultyFilter(difficultyFilter === d ? null : d)
                }
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {filteredCatalog.length === 0 && hasFilters && (
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 15,
              fontStyle: "italic",
              color: T.inkMuted,
              textAlign: "center",
              padding: "48px 0",
            }}
          >
            No courses match your search.
          </div>
        )}

        {/* Continue learning */}
        {continueLearning.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <SectionHeader title="Continue learning" />
            <div style={grid}>
              {continueLearning.map(({ course, stats }) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  stats={stats}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}

        {/* Not started */}
        {notStarted.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <SectionHeader title="Not started" />
            <div style={grid}>
              {notStarted.map(({ course, stats }) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  stats={stats}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed */}
        {completed.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <SectionHeader title="Completed" />
            <div style={grid}>
              {completed.map(({ course, stats }) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  stats={stats}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .catalog-card-desc {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
