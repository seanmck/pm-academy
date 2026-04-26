import React from "react";
import { quizKey } from "@pm-academy/shared";
import type {
  Course,
  PersonalizedContent,
  CaseStudyProgress,
  CaseStudyTierId,
  Module,
  Lesson,
} from "@pm-academy/shared";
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

const monoLabel: React.CSSProperties = {
  fontFamily: T.fontMono,
  fontSize: 10,
  letterSpacing: 2,
  textTransform: "uppercase",
};

function findResumeTarget(
  course: Course,
  progress: DashboardProps["progress"],
): { lesson: Lesson; module: Module; index: number } | null {
  for (const mod of course.modules) {
    for (let i = 0; i < mod.lessons.length; i++) {
      const lesson = mod.lessons[i];
      if (!progress[lesson.id]?.completed) {
        return { lesson, module: mod, index: i };
      }
    }
  }
  return null;
}

// ── Folio ───────────────────────────────────────────────────────────────

function Folio({
  courseOrder,
  onBack,
}: {
  courseOrder: number;
  onBack: () => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        borderBottom: `0.5px solid ${T.ink}`,
        paddingBottom: 8,
        marginBottom: 32,
        ...monoLabel,
        color: T.inkSoft,
      }}
    >
      <div
        onClick={onBack}
        style={{ cursor: "pointer", textAlign: "left" }}
      >
        ← Curriculum
      </div>
      <div style={{ textAlign: "center" }}>PM Academy</div>
      <div style={{ textAlign: "right" }}>Course {String(courseOrder).padStart(2, "0")}</div>
    </div>
  );
}

// ── Module row ─────────────────────────────────────────────────────────

function ModuleRow({
  course,
  mod,
  index,
  progress,
  onNavigate,
}: {
  course: Course;
  mod: Module;
  index: number;
  progress: DashboardProps["progress"];
  onNavigate: (view: ViewState) => void;
}) {
  const completedInModule = mod.lessons.filter((l) => progress[l.id]?.completed).length;
  const total = mod.lessons.length;
  const isActive = completedInModule > 0 && completedInModule < total;
  const isComplete = total > 0 && completedInModule === total;
  const numeralColor = isActive ? T.accent : isComplete ? T.inkMute : T.ink;
  const minutes = Math.max(15, total * 22);

  return (
    <div
      className="course-module-row"
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr 360px",
        gap: 32,
        padding: "28px 0",
        borderTop: index === 0 ? "none" : `0.5px solid ${T.rule}`,
      }}
    >
      {/* Numeral column */}
      <div style={{ textAlign: "right", paddingTop: 4 }}>
        <div
          style={{
            fontFamily: T.fontDisplay,
            fontSize: 56,
            fontStyle: "italic",
            fontWeight: 500,
            lineHeight: 0.9,
            color: numeralColor,
          }}
        >
          {toRoman(mod.id).toUpperCase()}
        </div>
        {isActive && (
          <div
            style={{
              ...monoLabel,
              fontSize: 9,
              letterSpacing: 1.8,
              color: T.accent,
              marginTop: 6,
            }}
          >
            Active
          </div>
        )}
      </div>

      {/* Body column */}
      <div>
        <div
          onClick={() => onNavigate({ course: course.id, module: mod.id })}
          style={{ cursor: "pointer" }}
        >
          <h2
            style={{
              fontFamily: T.fontDisplay,
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.1,
              margin: "0 0 8px",
              color: T.ink,
              textWrap: "balance" as React.CSSProperties["textWrap"],
            }}
          >
            {mod.title}
          </h2>
          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 15,
              lineHeight: 1.55,
              color: T.inkSoft,
              fontStyle: "italic",
              margin: "0 0 12px",
              maxWidth: 540,
              textWrap: "pretty" as React.CSSProperties["textWrap"],
            }}
          >
            {mod.description}
          </p>
        </div>
        <div
          style={{
            ...monoLabel,
            fontSize: 10,
            letterSpacing: 1.5,
            color: T.inkMute,
          }}
        >
          {total} {total === 1 ? "lesson" : "lessons"}
          {completedInModule > 0 && ` · ${completedInModule} reviewed`}
          {` · ~${minutes}min`}
        </div>
      </div>

      {/* Lessons checkbox column */}
      <div className="course-lessons-col">
        {mod.lessons.map((lesson, li) => {
          const done = !!progress[lesson.id]?.completed;
          return (
            <div
              key={lesson.id}
              onClick={() => onNavigate({ course: course.id, lesson: lesson.id })}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                padding: "6px 0",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  flexShrink: 0,
                  border: `1px solid ${T.ink}`,
                  background: done ? T.ink : "transparent",
                  color: T.paper,
                  fontFamily: T.fontMono,
                  fontSize: 10,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                  transform: "translateY(2px)",
                }}
              >
                {done ? "✓" : ""}
              </span>
              <span
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 10,
                  color: T.inkMute,
                  letterSpacing: 1,
                  width: 28,
                  flexShrink: 0,
                }}
              >
                {mod.id}.{li + 1}
              </span>
              <span
                style={{
                  flex: 1,
                  fontFamily: T.fontSerif,
                  fontSize: 14,
                  color: done ? T.inkMute : T.ink,
                  textDecoration: done ? "line-through" : "none",
                  textDecorationColor: T.inkMute,
                  lineHeight: 1.4,
                }}
              >
                {lesson.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Case study card ────────────────────────────────────────────────────

function CaseStudyCard({
  course,
  tier,
  progress,
  caseStudyProgress,
  onNavigate,
}: {
  course: Course;
  tier: NonNullable<Course["caseStudyTiers"]>[number];
  progress: DashboardProps["progress"];
  caseStudyProgress: CaseStudyProgress[];
  onNavigate: (view: ViewState) => void;
}) {
  const prereqLessons = course.modules
    .filter((m) => tier.prerequisiteModules.includes(m.id))
    .flatMap((m) => m.lessons);
  const prereqCompleted = prereqLessons.filter((l) => progress[l.id]?.completed).length;
  const isUnlocked = prereqCompleted === prereqLessons.length;
  const tierCompletions = caseStudyProgress.filter(
    (p) => p.tierId === tier.id && p.completed,
  );
  const isCompleted = tierCompletions.length > 0;
  const competencies = [...new Set(tierCompletions.flatMap((p) => p.competenciesDemonstrated))];

  return (
    <div
      onClick={
        isUnlocked
          ? () => onNavigate({ course: course.id, caseStudy: tier.id })
          : undefined
      }
      style={{
        background: T.paperDeep,
        borderTop: `2px solid ${T.ink}`,
        padding: "20px 24px",
        margin: "8px 0",
        cursor: isUnlocked ? "pointer" : "default",
        opacity: isUnlocked ? 1 : 0.6,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              ...monoLabel,
              fontSize: 10,
              letterSpacing: 2,
              color: T.accent,
              marginBottom: 6,
            }}
          >
            Case study · {tier.id}
          </div>
          <div
            style={{
              fontFamily: T.fontDisplay,
              fontSize: 24,
              fontWeight: 500,
              fontStyle: "italic",
              color: isUnlocked ? T.ink : T.inkMute,
              lineHeight: 1.15,
            }}
          >
            {tier.title}
          </div>
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            fontStyle: "italic",
            color: isCompleted
              ? T.success
              : isUnlocked
                ? T.accent
                : T.inkMute,
            whiteSpace: "nowrap",
          }}
        >
          {isCompleted
            ? "completed →"
            : isUnlocked
              ? "ready to begin →"
              : `${prereqCompleted}/${prereqLessons.length} lessons`}
        </div>
      </div>
      {isCompleted && competencies.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginTop: 12,
          }}
        >
          {competencies.map((comp) => (
            <span
              key={comp}
              style={{
                fontFamily: T.fontMono,
                fontSize: 9,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: T.success,
                background: T.successLight,
                padding: "3px 10px",
              }}
            >
              {comp}
            </span>
          ))}
        </div>
      )}
      {!isUnlocked && (
        <div
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 13,
            color: T.inkMute,
            marginTop: 8,
          }}
        >
          Unlocks after Module{tier.prerequisiteModules.length === 1 ? "" : "s"}{" "}
          {tier.prerequisiteModules.map((id) => toRoman(id).toUpperCase()).join(", ")}.
        </div>
      )}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────

export default function Dashboard({
  course,
  profile,
  progress,
  personalizingCount,
  caseStudyProgress,
  onNavigate,
  onChangeDomain,
}: DashboardProps) {
  const courseLessonIds = new Set(
    course.modules.flatMap((m) => m.lessons.map((l) => l.id)),
  );
  const totalLessons = courseLessonIds.size;
  const completedLessons = Object.entries(progress).filter(
    ([id, p]) => p.completed && courseLessonIds.has(id),
  ).length;
  const personalizing = profile?.domain && personalizingCount < totalLessons;
  const quizzesDone = course.modules.filter(
    (mod) => progress[quizKey(course.id, mod.id)]?.quizScore != null,
  ).length;

  const courseCaseStudyTiers = course.caseStudyTiers ?? [];
  const resumeTarget = findResumeTarget(course, progress);
  const resumeLabel = resumeTarget
    ? `${resumeTarget.module.id}.${toRoman(resumeTarget.index + 1).toUpperCase()}`
    : null;

  const pct = totalLessons > 0 ? completedLessons / totalLessons : 0;
  const courseDifficulty = course.difficulty
    ? course.difficulty.toUpperCase()
    : null;

  return (
    <div
      className="course-root"
      style={{
        background: T.paper,
        minHeight: "100vh",
        padding: "56px 64px",
        color: T.ink,
        fontFamily: T.fontSerif,
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <Folio
          courseOrder={course.order}
          onBack={() => onNavigate("catalog")}
        />

        {/* Header spread */}
        <div
          className="course-header"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.6fr",
            gap: 56,
            marginBottom: 56,
          }}
        >
          <div>
            <div
              style={{
                ...monoLabel,
                fontSize: 10,
                letterSpacing: 2.5,
                color: T.accent,
                marginBottom: 10,
              }}
            >
              Course {String(course.order).padStart(2, "0")} · {course.category}
              {courseDifficulty ? ` · ${courseDifficulty}` : ""}
            </div>
            <div
              className="course-numeral"
              style={{
                fontFamily: T.fontDisplay,
                fontSize: 220,
                lineHeight: 0.85,
                fontWeight: 500,
                color: T.accent,
                fontStyle: "italic",
                letterSpacing: -8,
              }}
            >
              {toRoman(course.order).toUpperCase()}
            </div>
            {profile?.domain && (
              <div
                style={{
                  ...monoLabel,
                  fontSize: 10,
                  letterSpacing: 2,
                  color: T.inkMute,
                  marginTop: 12,
                }}
              >
                Tailored for {profile.domain.toLowerCase()}
                {onChangeDomain && (
                  <>
                    {" · "}
                    <span
                      onClick={onChangeDomain}
                      style={{ cursor: "pointer", color: T.accent }}
                    >
                      change
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
          <div>
            <h1
              className="course-h1"
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(48px, 8vw, 96px)",
                lineHeight: 0.95,
                letterSpacing: -2,
                fontWeight: 500,
                margin: "0 0 24px",
                textWrap: "balance" as React.CSSProperties["textWrap"],
                color: T.ink,
              }}
            >
              {course.title}
            </h1>
            <p
              style={{
                fontFamily: T.fontSerif,
                fontSize: 21,
                lineHeight: 1.45,
                color: T.inkSoft,
                fontStyle: "italic",
                margin: "0 0 28px",
                maxWidth: 580,
                textWrap: "pretty" as React.CSSProperties["textWrap"],
              }}
            >
              {course.description}
            </p>

            {personalizing && (
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 14,
                  fontStyle: "italic",
                  color: T.inkMute,
                  marginBottom: 16,
                }}
              >
                Tailoring your syllabus — {personalizingCount} of {totalLessons} sections prepared.
              </div>
            )}

            {/* Progress block */}
            <div
              style={{
                paddingTop: 16,
                borderTop: `0.5px solid ${T.rule}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  ...monoLabel,
                  fontSize: 11,
                  letterSpacing: 1.5,
                  color: T.ink,
                  marginBottom: 8,
                }}
              >
                <span>
                  Progress · {completedLessons} of {totalLessons}
                  {quizzesDone > 0 ? ` · ${quizzesDone} exam${quizzesDone !== 1 ? "s" : ""} taken` : ""}
                </span>
                <span style={{ color: T.accent }}>{Math.round(pct * 100)}%</span>
              </div>
              <div
                style={{
                  position: "relative",
                  height: 2,
                  background: T.paperDeep,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: `${pct * 100}%`,
                    background: T.ink,
                  }}
                />
              </div>

              <div className="course-cta-row" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {resumeTarget && (
                  <button
                    onClick={() =>
                      onNavigate({ course: course.id, lesson: resumeTarget.lesson.id })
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
                    {completedLessons === 0 ? "Begin reading" : "Resume"} → {resumeLabel}
                  </button>
                )}
                {!resumeTarget && (
                  <span
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 14,
                      fontStyle: "italic",
                      color: T.success,
                    }}
                  >
                    Course completed ✓
                  </span>
                )}
                {onChangeDomain && (
                  <button
                    onClick={onChangeDomain}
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
                    Change domain
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modules section header */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
          <div style={{ ...monoLabel, fontSize: 11, letterSpacing: 3, color: T.ink }}>
            § Modules
          </div>
          <div style={{ flex: 1, height: 1, background: T.ink }} />
          <div style={{ ...monoLabel, fontSize: 11, letterSpacing: 2, color: T.inkMute }}>
            {String(course.modules.length).padStart(2, "0")} ENTRIES
          </div>
        </div>

        {/* Module list with case study cards interleaved */}
        {course.modules.map((mod, i) => {
          const caseStudyAfter = courseCaseStudyTiers.find(
            (tier) =>
              tier.prerequisiteModules[tier.prerequisiteModules.length - 1] === mod.id,
          );

          return (
            <React.Fragment key={mod.id}>
              <ModuleRow
                course={course}
                mod={mod}
                index={i}
                progress={progress}
                onNavigate={onNavigate}
              />
              {caseStudyAfter && (
                <CaseStudyCard
                  course={course}
                  tier={caseStudyAfter}
                  progress={progress}
                  caseStudyProgress={caseStudyProgress}
                  onNavigate={onNavigate}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .course-root { padding: 32px 24px !important; }
          .course-header { grid-template-columns: 1fr !important; gap: 24px !important; text-align: center; }
          .course-header > div:first-child { display: flex; flex-direction: column; align-items: center; }
          .course-numeral { font-size: 140px !important; }
          .course-module-row { grid-template-columns: 56px 1fr !important; gap: 20px !important; }
          .course-lessons-col { grid-column: 2 / 3; padding-top: 8px; }
        }
        @media (max-width: 640px) {
          .course-root { padding: 24px 18px !important; }
          .course-cta-row > button { flex: 1; }
          .course-numeral { font-size: 140px !important; }
          .course-h1 { font-size: 36px !important; line-height: 1 !important; letter-spacing: -1 !important; }
          .course-module-row { grid-template-columns: 36px 1fr !important; gap: 14px !important; padding: 16px 0 !important; border-top: 0.5px dotted ${T.rule} !important; }
          .course-module-row > div:first-child > div:first-child { font-size: 32px !important; }
          .course-lessons-col { padding-top: 4px; }
        }
      `}</style>
    </div>
  );
}
