import React, { useMemo, useState } from "react";
import type { Course, CourseDifficulty, CaseStudyTierId } from "@pm-academy/shared";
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

interface CatalogViewProps {
  catalog: Course[];
  progress: Record<
    string,
    { completed: boolean; quizScore?: number; quizTotal?: number }
  >;
  profile: { domain: string | null } | null;
  onNavigate: (view: ViewState) => void;
}

interface CourseStats {
  totalLessons: number;
  completedLessons: number;
  started: boolean;
  completed: boolean;
  totalModules: number;
  hours: number;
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
    totalModules: course.modules.length,
    hours: course.estimatedMinutes ? Math.max(1, Math.round(course.estimatedMinutes / 60)) : 0,
  };
}

const monoLabel: React.CSSProperties = {
  fontFamily: T.fontMono,
  fontSize: 10,
  letterSpacing: 3,
  textTransform: "uppercase",
};

// ── Title plate ─────────────────────────────────────────────────────────

function TitlePlate({ domain }: { domain: string | null }) {
  return (
    <div style={{ borderTop: `2px solid ${T.ink}`, marginBottom: 32 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        <div style={{ ...monoLabel, color: T.inkSoft }}>
          PM Academy · The Curriculum
        </div>
        <div style={{ ...monoLabel, color: T.inkSoft }}>
          {domain ? `Tailored for ${domain.toLowerCase()}` : "A textbook in product management"}
        </div>
      </div>
      <div style={{ borderTop: `0.5px solid ${T.ink}`, paddingTop: 4 }}>
        <h1
          style={{
            fontFamily: T.fontDisplay,
            fontSize: "clamp(56px, 9vw, 116px)",
            fontWeight: 500,
            lineHeight: 0.95,
            letterSpacing: -3,
            margin: "12px 0 8px",
            fontStyle: "italic",
            color: T.ink,
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}
        >
          The Curriculum
        </h1>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 18,
            fontStyle: "italic",
            color: T.inkSoft,
            paddingBottom: 14,
          }}
        >
          Six courses on the craft of product management — fundamentals, case studies, and exercises.
        </div>
      </div>
    </div>
  );
}

// ── Lede ────────────────────────────────────────────────────────────────

function Lede() {
  return (
    <div
      className="catalog-lede"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: 40,
        marginBottom: 48,
      }}
    >
      <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2, color: T.accent, paddingTop: 4 }}>
        On the curriculum
      </div>
      <div>
        <p
          style={{
            fontFamily: T.fontSerif,
            fontSize: 22,
            lineHeight: 1.4,
            margin: 0,
            color: T.ink,
            textWrap: "pretty" as React.CSSProperties["textWrap"],
          }}
        >
          <span
            style={{
              float: "left",
              fontFamily: T.fontDisplay,
              fontSize: 96,
              lineHeight: 0.78,
              fontWeight: 600,
              color: T.accent,
              paddingRight: 10,
              paddingTop: 6,
              fontStyle: "italic",
            }}
          >
            T
          </span>
          he craft of product management is best learned in fragments — a customer interview here, a poorly-chosen metric there. The courses below put those fragments in order, from first principles through the work as it is actually practiced.
        </p>
      </div>
    </div>
  );
}

// ── Section header ─────────────────────────────────────────────────────

function SectionRule({ label, count }: { label: string; count: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 20 }}>
      <div style={{ ...monoLabel, fontSize: 11, color: T.ink }}>{label}</div>
      <div style={{ flex: 1, height: 1, background: T.ink }} />
      <div style={{ fontFamily: T.fontMono, fontSize: 11, color: T.inkMute, letterSpacing: 2, textTransform: "uppercase" }}>
        {count}
      </div>
    </div>
  );
}

// ── Featured course ────────────────────────────────────────────────────

function FeaturedCourse({
  course,
  stats,
  progress,
  onNavigate,
}: {
  course: Course;
  stats: CourseStats;
  progress: CatalogViewProps["progress"];
  onNavigate: (view: ViewState) => void;
}) {
  return (
    <div
      className="catalog-featured"
      style={{
        display: "grid",
        gridTemplateColumns: "1.3fr 1fr",
        gap: 48,
        alignItems: "start",
      }}
    >
      <div
        onClick={() => onNavigate({ course: course.id })}
        style={{ cursor: "pointer" }}
      >
        <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2, color: T.accent, marginBottom: 8 }}>
          Featured · {course.category}
        </div>
        <h2
          style={{
            fontFamily: T.fontDisplay,
            fontSize: "clamp(40px, 6vw, 64px)",
            lineHeight: 0.95,
            letterSpacing: -1.5,
            fontWeight: 500,
            margin: "0 0 16px",
            textWrap: "balance" as React.CSSProperties["textWrap"],
            color: T.ink,
          }}
        >
          {course.title}
        </h2>
        <div
          className="catalog-featured-desc"
          style={{
            fontFamily: T.fontSerif,
            fontSize: 19,
            lineHeight: 1.5,
            color: T.inkSoft,
            fontStyle: "italic",
            marginBottom: 20,
            columnCount: 2,
            columnGap: 24,
            columnRule: `0.5px solid ${T.rule}`,
            textWrap: "pretty" as React.CSSProperties["textWrap"],
          }}
        >
          {course.description}
        </div>
        <div
          style={{
            display: "flex",
            gap: 24,
            fontFamily: T.fontMono,
            fontSize: 11,
            letterSpacing: 1,
            color: T.ink,
            textTransform: "uppercase",
            paddingTop: 16,
            borderTop: `0.5px solid ${T.ink}`,
            flexWrap: "wrap",
          }}
        >
          <span><strong style={{ fontWeight: 600 }}>{stats.totalModules}</strong> modules</span>
          <span><strong style={{ fontWeight: 600 }}>{stats.totalLessons}</strong> lessons</span>
          {stats.hours > 0 && <span>~{stats.hours}h</span>}
          <span
            style={{
              marginLeft: "auto",
              color: T.accent,
              fontStyle: "italic",
              textTransform: "none",
              letterSpacing: 0,
              fontFamily: T.fontSerif,
              fontSize: 14,
            }}
          >
            {stats.completed ? "completed →" : stats.started ? "in progress →" : "begin reading →"}
          </span>
        </div>
      </div>

      {/* Inline TOC card */}
      <div
        style={{
          background: T.paperDeep,
          padding: "28px 28px 24px",
          borderTop: `2px solid ${T.ink}`,
        }}
      >
        <div style={{ ...monoLabel, fontSize: 10, letterSpacing: 2.5, color: T.ink, marginBottom: 12 }}>
          Table of contents
        </div>
        {course.modules.map((m, i) => {
          const moduleLessonIds = m.lessons.map((l) => l.id);
          const done = moduleLessonIds.filter((id) => progress[id]?.completed).length;
          const showProgress = done > 0;
          return (
            <div
              key={m.id}
              onClick={() => onNavigate({ course: course.id, module: m.id })}
              style={{
                display: "flex",
                alignItems: "baseline",
                padding: "10px 0",
                borderBottom:
                  i < course.modules.length - 1
                    ? `0.5px dotted ${T.rule}`
                    : "none",
                cursor: "pointer",
                gap: 8,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: 24,
                  fontStyle: "italic",
                  color: T.accent,
                  width: 32,
                  flexShrink: 0,
                }}
              >
                {toRoman(m.id).toUpperCase()}
              </div>
              <div style={{ fontFamily: T.fontSerif, fontSize: 17, color: T.ink }}>
                {m.title}
              </div>
              <div
                style={{
                  flex: 1,
                  borderBottom: `0.5px dotted ${T.rule}`,
                  margin: "0 8px",
                  transform: "translateY(-4px)",
                }}
              />
              <div
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 10,
                  color: T.inkMute,
                  letterSpacing: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {showProgress
                  ? `${done}/${m.lessons.length}`
                  : `${m.lessons.length} lessons`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Course column (3-up grid card) ─────────────────────────────────────

function CourseColumn({
  course,
  stats,
  idx,
  isLastInRow,
  onNavigate,
}: {
  course: Course;
  stats: CourseStats;
  idx: number;
  isLastInRow: boolean;
  onNavigate: (view: ViewState) => void;
}) {
  return (
    <div
      onClick={() => onNavigate({ course: course.id })}
      style={{
        padding: "24px 24px 20px",
        borderRight: isLastInRow ? "none" : `0.5px solid ${T.rule}`,
        cursor: "pointer",
        transition: "background 150ms ease",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = T.paperDeep; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
    >
      <div style={{ ...monoLabel, fontSize: 9, letterSpacing: 2, color: T.inkMute, marginBottom: 6 }}>
        №&nbsp;{String(idx).padStart(2, "0")} · {course.category}
      </div>
      <h3
        style={{
          fontFamily: T.fontDisplay,
          fontSize: 28,
          lineHeight: 1.05,
          fontWeight: 500,
          margin: "0 0 8px",
          textWrap: "balance" as React.CSSProperties["textWrap"],
          color: T.ink,
        }}
      >
        {course.title}
      </h3>
      <div
        className="catalog-card-desc"
        style={{
          fontFamily: T.fontSerif,
          fontSize: 14,
          lineHeight: 1.5,
          color: T.inkSoft,
          fontStyle: "italic",
          marginBottom: 14,
        }}
      >
        {course.description}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: T.fontMono,
          fontSize: 10,
          letterSpacing: 1,
          color: T.inkMute,
          textTransform: "uppercase",
          borderTop: `0.5px solid ${T.rule}`,
          paddingTop: 8,
        }}
      >
        <span>{course.difficulty ?? `${stats.totalLessons} lessons`}</span>
        {stats.hours > 0 && <span>~{stats.hours}h</span>}
        {stats.started && !stats.completed && (
          <span style={{ color: T.accent }}>{stats.completedLessons}/{stats.totalLessons}</span>
        )}
        {stats.completed && <span style={{ color: T.success }}>completed</span>}
      </div>
    </div>
  );
}

// ── Filter chip (mono pill, bottom-rule on active) ─────────────────────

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
        fontFamily: T.fontMono,
        fontSize: 10,
        letterSpacing: 2,
        textTransform: "uppercase",
        background: "transparent",
        color: active ? T.ink : T.inkMute,
        border: "none",
        borderBottom: active ? `1.5px solid ${T.ink}` : "1.5px solid transparent",
        padding: "6px 0",
        cursor: "pointer",
        transition: "color 150ms ease",
      }}
    >
      {label}
    </button>
  );
}

// ── Main ───────────────────────────────────────────────────────────────

export default function CatalogView({
  catalog,
  progress,
  profile,
  onNavigate,
}: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<CourseDifficulty | null>(null);

  const difficulties = useMemo(() => {
    const set = new Set(catalog.map((c) => c.difficulty).filter(Boolean));
    return [...set] as CourseDifficulty[];
  }, [catalog]);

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

  const ranked = filteredCatalog.map((course) => ({
    course,
    stats: getCourseStats(course, progress),
  }));

  const inProgress = ranked.find((r) => r.stats.started && !r.stats.completed);
  const featured = inProgress ?? ranked[0];
  const remaining = ranked.filter((r) => r.course.id !== featured?.course.id);

  const hasFilters = !!searchQuery || !!difficultyFilter;

  return (
    <div
      className="catalog-root"
      style={{
        background: T.paper,
        minHeight: "100vh",
        padding: "56px 64px",
        color: T.ink,
        fontFamily: T.fontSerif,
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <TitlePlate domain={profile?.domain ?? null} />
        <Lede />

        {/* Search + filter row, restyled mono */}
        <div
          className="catalog-controls"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 24,
            alignItems: "end",
            marginBottom: 32,
            paddingBottom: 12,
            borderBottom: `0.5px solid ${T.rule}`,
          }}
        >
          <input
            type="text"
            placeholder="Search the curriculum…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              fontFamily: T.fontSerif,
              fontSize: 16,
              fontStyle: "italic",
              background: "transparent",
              border: "none",
              borderBottom: `0.5px solid ${T.rule}`,
              padding: "8px 0",
              color: T.ink,
              outline: "none",
            }}
          />
          {difficulties.length > 1 && (
            <div style={{ display: "flex", gap: 24, justifyContent: "flex-end" }}>
              <Chip
                label="All levels"
                active={!difficultyFilter}
                onClick={() => setDifficultyFilter(null)}
              />
              {difficulties.map((d) => (
                <Chip
                  key={d}
                  label={d}
                  active={difficultyFilter === d}
                  onClick={() => setDifficultyFilter(d)}
                />
              ))}
            </div>
          )}
        </div>

        {filteredCatalog.length === 0 && hasFilters && (
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 17,
              fontStyle: "italic",
              color: T.inkMute,
              textAlign: "center",
              padding: "64px 0",
            }}
          >
            No courses match your search.
          </div>
        )}

        {featured && (
          <>
            <SectionRule
              label={
                inProgress
                  ? "§ Continue where you left off"
                  : "§ Begin here"
              }
              count={`${ranked.length} ${ranked.length === 1 ? "course" : "courses"}`}
            />
            <FeaturedCourse
              course={featured.course}
              stats={featured.stats}
              progress={progress}
              onNavigate={onNavigate}
            />
          </>
        )}

        {remaining.length > 0 && (
          <div
            className="catalog-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 0,
              borderTop: `0.5px solid ${T.ink}`,
              marginTop: 48,
            }}
          >
            {remaining.map((r, i) => (
              <CourseColumn
                key={r.course.id}
                course={r.course}
                stats={r.stats}
                idx={i + 2}
                isLastInRow={(i + 1) % 3 === 0 || i === remaining.length - 1}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .catalog-card-desc {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .catalog-featured-desc {
          display: -webkit-box;
          -webkit-line-clamp: 6;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 900px) {
          .catalog-root { padding: 32px 24px !important; }
          .catalog-featured { grid-template-columns: 1fr !important; gap: 24px !important; }
          .catalog-grid { grid-template-columns: 1fr 1fr !important; }
          .catalog-grid > div { border-right: none !important; border-bottom: 0.5px solid ${T.rule}; }
          .catalog-featured-desc { column-count: 1 !important; }
        }
        @media (max-width: 640px) {
          .catalog-root { padding: 24px 18px !important; }
          .catalog-lede { grid-template-columns: 1fr !important; gap: 16px !important; }
          .catalog-grid { grid-template-columns: 1fr !important; }
          .catalog-controls { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </div>
  );
}
