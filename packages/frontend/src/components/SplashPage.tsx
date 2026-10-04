import React, { useState, useEffect, useMemo } from "react";
import { AUTH_OPTIONS, useAuth } from "../auth/AuthContext";
import { CATALOG } from "@pm-academy/shared";
import type { Course } from "@pm-academy/shared";
import { T, getModuleColor } from "../theme";
import { trackEvent } from "../analytics/posthog";

const PAPER = "#FFFEF9";
const PAPER_DEEP = "#F9F5EC";
const RULE = "#EBD5D0";
const RULE_SOFT = "#F0EBE3";
const INK = "#3D3530";
const INK_SOFT = "#8A7B6E";
const INK_MUTE = "#B8A89A";

function curriculumStats(courses: Course[]) {
  let modules = 0;
  let lessons = 0;
  let exams = 0;
  let scenarios = 0;
  for (const c of courses) {
    modules += c.modules.length;
    for (const m of c.modules) {
      lessons += m.lessons.length;
      if (m.quiz) exams++;
    }
    for (const t of c.caseStudyTiers ?? []) {
      scenarios += t.scenarios.length;
    }
  }
  return { courses: courses.length, modules, lessons, exams, scenarios };
}

export default function SplashPage() {
  const {
    authError,
    loginWithMicrosoft,
    loginWithGitHub,
    enterAsGuest,
  } = useAuth();
  const [loading, setLoading] = useState(false);

  const orderedCourses = useMemo(
    () => [...CATALOG].sort((a, b) => a.order - b.order),
    [],
  );
  const stats = useMemo(() => curriculumStats(orderedCourses), [orderedCourses]);

  const [previewCourseId, setPreviewCourseId] = useState<string>(
    orderedCourses[0].id,
  );
  const previewCourse =
    orderedCourses.find((c) => c.id === previewCourseId) ?? orderedCourses[0];

  useEffect(() => {
    trackEvent("splash_viewed");
  }, []);

  const handleMicrosoft = async () => {
    trackEvent("sign_in_clicked", { provider: "microsoft", location: "splash" });
    setLoading(true);
    try {
      await loginWithMicrosoft();
    } catch {
      setLoading(false);
    }
  };

  const handleGitHub = () => {
    trackEvent("sign_in_clicked", { provider: "github", location: "splash" });
    loginWithGitHub();
  };

  const handleGuest = () => {
    trackEvent("splash_entered", { method: "guest" });
    enterAsGuest();
  };

  const handlePickCourse = (courseId: string) => {
    setPreviewCourseId(courseId);
    trackEvent("splash_course_previewed", { courseId });
  };

  return (
    <div
      className="splash-root"
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      {/* Hero */}
      <div
        className="splash-section splash-hero"
        style={{
          background: PAPER,
          textAlign: "center",
          padding: "72px 64px 56px",
          borderBottom: `1.5px solid ${RULE}`,
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 11,
            letterSpacing: 2,
            color: INK_MUTE,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Azure Cloud Native PM Academy
        </div>
        <h1
          className="splash-hero-title"
          style={{
            fontFamily: T.fontSerif,
            fontSize: 56,
            fontWeight: 500,
            color: INK,
            lineHeight: 1.15,
            margin: "0 auto 22px",
            maxWidth: 1100,
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}
        >
          The product management curriculum, rewritten for your role.
        </h1>
        <p
          className="splash-hero-lede"
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 19,
            color: INK_SOFT,
            maxWidth: 820,
            margin: "0 auto 40px",
            lineHeight: 1.6,
            textWrap: "pretty" as React.CSSProperties["textWrap"],
          }}
        >
          Four self-paced courses on the craft of product management — from
          foundations through launches, communication, and the history of the
          role — with lessons, exercises, case studies, and an AI tutor tailored
          to your domain.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          {AUTH_OPTIONS.microsoft && <button
            onClick={handleMicrosoft}
            disabled={loading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "#5E5E5E",
              background: "#FFFFFF",
              border: "1px solid #8C8C8C",
              borderRadius: 0,
              padding: "0 16px",
              height: 41,
              minWidth: 240,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 21 21"
              style={{ marginRight: 12 }}
            >
              <rect x="1" y="1" width="9" height="9" fill="#F25022" />
              <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
              <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
              <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
            </svg>
            {loading ? "Signing in..." : "Sign in with Microsoft"}
          </button>}

          {AUTH_OPTIONS.github && <button
            onClick={handleGitHub}
            disabled={loading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              background: "#24292f",
              border: "1px solid #24292f",
              borderRadius: 0,
              padding: "0 16px",
              height: 41,
              minWidth: 240,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="#FFFFFF"
              style={{ marginRight: 12 }}
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Sign in with GitHub
          </button>}

          {AUTH_OPTIONS.guest && <div
            onClick={handleGuest}
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              fontSize: 14,
              color: INK_SOFT,
              cursor: "pointer",
              marginTop: 8,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            Continue as guest →
          </div>}
          <div
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              fontSize: 12,
              color: INK_MUTE,
              maxWidth: 320,
              lineHeight: 1.5,
            }}
          >
            {AUTH_OPTIONS.guest
              ? "Sign in to save progress and unlock the AI tutor and personalized content."
              : "Sign in with your authorized Azure Cloud Native account."}
          </div>
          {authError && (
            <div
              role="alert"
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: "#A4262C",
                maxWidth: 420,
                lineHeight: 1.5,
              }}
            >
              {authError}
            </div>
          )}
        </div>
      </div>

      {/* Curriculum at a glance — stat strip */}
      <div
        className="splash-section"
        style={{
          background: PAPER,
          borderBottom: `1.5px solid ${RULE}`,
          padding: "32px 64px",
        }}
      >
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
          }}
          className="stat-grid"
        >
          <Stat number={stats.courses} label="courses" />
          <Stat number={stats.modules} label="modules" />
          <Stat number={stats.lessons} label="lessons" />
          <Stat number={stats.scenarios} label="case studies" />
        </div>
      </div>

      {/* Course catalog */}
      <div
        className="splash-section"
        style={{
          background: PAPER,
          padding: "64px 64px 56px",
          borderBottom: `1.5px solid ${RULE}`,
        }}
      >
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <SectionLabel>The curriculum</SectionLabel>
          <h2
            style={{
              fontFamily: T.fontSerif,
              fontSize: 26,
              fontWeight: 500,
              color: INK,
              margin: "10px 0 32px",
              lineHeight: 1.3,
              maxWidth: 640,
            }}
          >
            Four courses, designed to be taken in any order.
          </h2>

          <div
            className="course-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 20,
            }}
          >
            {orderedCourses.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                onClick={() => handlePickCourse(c.id)}
                isActive={c.id === previewCourseId}
              />
            ))}
          </div>
        </div>
      </div>

      {/* What makes it different */}
      <div
        className="splash-section"
        style={{
          background: PAPER,
          padding: "56px 64px 48px",
          borderBottom: `1.5px solid ${RULE}`,
        }}
      >
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <SectionLabel>What makes it different</SectionLabel>
          <div
            className="value-grid"
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 56,
            }}
          >
            <ValueProp
              eyebrow="01"
              title="Tailored to your role"
              body="An AI rewrites every lesson and exercise with examples from your specific domain — infrastructure, developer tools, AI platforms, or whatever you ship."
            />
            <ValueProp
              eyebrow="02"
              title="An AI tutor on demand"
              body="Discuss any exercise, ask for feedback on your thinking, and get domain-aware coaching anywhere in the syllabus."
            />
            <ValueProp
              eyebrow="03"
              title="Practice through simulations"
              body="Multi-turn case studies with realistic stakeholders, real tensions, and consequences. Three difficulty tiers."
            />
          </div>
        </div>
      </div>

      {/* Syllabus preview — switchable per course */}
      <div
        className="splash-section"
        style={{
          background: PAPER_DEEP,
          flex: 1,
          padding: "56px 64px 64px",
        }}
      >
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <SectionLabel>Browse a syllabus</SectionLabel>
          <div
            className="syllabus-tabs"
            style={{
              marginTop: 16,
              marginBottom: 32,
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
            }}
          >
            {orderedCourses.map((c) => {
              const active = c.id === previewCourseId;
              return (
                <button
                  key={c.id}
                  onClick={() => handlePickCourse(c.id)}
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 11,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    padding: "8px 14px",
                    border: `0.5px solid ${active ? c.color : RULE}`,
                    borderRadius: 999,
                    background: active ? c.color : "transparent",
                    color: active ? PAPER : INK_SOFT,
                    cursor: "pointer",
                    transition:
                      "background 150ms ease, color 150ms ease, border-color 150ms ease",
                  }}
                >
                  {c.category}
                </button>
              );
            })}
          </div>

          <SyllabusPreview course={previewCourse} />
        </div>
      </div>

      {/* Footer stats line */}
      <div
        className="splash-section"
        style={{
          background: PAPER_DEEP,
          padding: "0 64px 40px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 12,
            color: INK_MUTE,
          }}
        >
          {stats.courses} courses · {stats.modules} modules · {stats.lessons}{" "}
          lessons · {stats.exams} module exams · {stats.scenarios} case-study
          simulations
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .course-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .syllabus-modules { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1100px) {
          .splash-hero-title { font-size: 44px !important; }
          .splash-hero-lede { font-size: 17px !important; }
        }
        @media (max-width: 900px) {
          .splash-section { padding-left: 32px !important; padding-right: 32px !important; }
          .splash-hero { padding-left: 32px !important; padding-right: 32px !important; padding-top: 56px !important; padding-bottom: 48px !important; }
          .splash-hero-title { font-size: 36px !important; }
          .value-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .syllabus-meta { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 720px) {
          .course-grid { grid-template-columns: 1fr !important; }
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; }
        }
        @media (max-width: 600px) {
          .splash-section { padding-left: 18px !important; padding-right: 18px !important; }
          .splash-hero { padding-left: 18px !important; padding-right: 18px !important; }
          .margin-line { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function Stat({ number, label }: { number: number; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 28,
          fontWeight: 500,
          color: INK,
          lineHeight: 1,
        }}
      >
        {number}
      </div>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          color: INK_MUTE,
          marginTop: 6,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: T.fontSans,
        fontSize: 10,
        letterSpacing: 1.5,
        color: INK_MUTE,
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}

function CourseCard({
  course,
  onClick,
  isActive,
}: {
  course: Course;
  onClick: () => void;
  isActive: boolean;
}) {
  const moduleCount = course.modules.length;
  const lessonCount = course.modules.reduce(
    (n, m) => n + m.lessons.length,
    0,
  );
  const scenarioCount =
    course.caseStudyTiers?.reduce((n, t) => n + t.scenarios.length, 0) ?? 0;

  return (
    <div
      onClick={onClick}
      style={{
        background: PAPER,
        border: `0.5px solid ${isActive ? course.color : RULE}`,
        borderLeft: `3px solid ${course.color}`,
        padding: "20px 22px 22px",
        cursor: "pointer",
        transition: "border-color 150ms ease, transform 150ms ease",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            color: course.color,
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {course.category}
        </div>
        {course.difficulty && (
          <div
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              fontSize: 11,
              color: INK_MUTE,
            }}
          >
            {course.difficulty}
          </div>
        )}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 18,
          fontWeight: 500,
          color: INK,
          lineHeight: 1.3,
          marginBottom: 8,
        }}
      >
        {course.title}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 13,
          color: INK_SOFT,
          lineHeight: 1.55,
          marginBottom: 14,
        }}
      >
        {course.description}
      </div>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 11,
          letterSpacing: 0.6,
          color: INK_MUTE,
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span>
          {moduleCount} modules · {lessonCount} lessons
        </span>
        {scenarioCount > 0 && <span>· {scenarioCount} simulations</span>}
        {course.supportsTailoring && (
          <span style={{ color: course.color }}>· tailored to you</span>
        )}
      </div>
    </div>
  );
}

function ValueProp({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          color: INK_MUTE,
          marginBottom: 10,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 16,
          fontWeight: 500,
          color: INK,
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 13,
          color: INK_SOFT,
          lineHeight: 1.65,
        }}
      >
        {body}
      </div>
    </div>
  );
}

function SyllabusPreview({ course }: { course: Course }) {
  const lessonCount = course.modules.reduce(
    (n, m) => n + m.lessons.length,
    0,
  );
  const examCount = course.modules.filter((m) => m.quiz).length;
  const scenarioCount =
    course.caseStudyTiers?.reduce((n, t) => n + t.scenarios.length, 0) ?? 0;

  return (
    <div
      className="syllabus-meta"
      style={{
        display: "grid",
        gridTemplateColumns: "300px 1fr",
        gap: 56,
        alignItems: "start",
      }}
    >
      {/* Course header — left column */}
      <div style={{ borderLeft: `3px solid ${course.color}`, paddingLeft: 20 }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: course.color,
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          {course.category}
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 22,
            fontWeight: 500,
            color: INK,
            lineHeight: 1.25,
            marginBottom: 12,
          }}
        >
          {course.title}
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 14,
            color: INK_SOFT,
            lineHeight: 1.6,
            marginBottom: 18,
          }}
        >
          {course.description}
        </div>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 11,
            letterSpacing: 0.6,
            color: INK_MUTE,
            lineHeight: 1.7,
          }}
        >
          {course.modules.length} modules · {lessonCount} lessons
          {examCount > 0 && <> · {examCount} exams</>}
          {scenarioCount > 0 && <> · {scenarioCount} simulations</>}
          {course.estimatedMinutes && (
            <>
              <br />
              ~{Math.round(course.estimatedMinutes / 60)}h ·{" "}
              {course.difficulty}
            </>
          )}
          {course.supportsTailoring && (
            <>
              <br />
              <span style={{ color: course.color }}>tailored to your role</span>
            </>
          )}
        </div>
      </div>

      {/* Module cards — right column, two-up */}
      <div
        className="syllabus-modules"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 0,
          borderTop: `0.5px solid ${RULE_SOFT}`,
        }}
      >
        {course.modules.map((mod, i) => {
          const isLastRow =
            i >= course.modules.length - (course.modules.length % 2 || 2);
          return (
            <div
              key={mod.id}
              style={{
                padding: "20px 24px 20px 0",
                borderBottom: isLastRow
                  ? "none"
                  : `0.5px solid ${RULE_SOFT}`,
                borderRight:
                  i % 2 === 0 ? `0.5px solid ${RULE_SOFT}` : "none",
                paddingLeft: i % 2 === 1 ? 24 : 0,
                display: "flex",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  fontSize: 22,
                  fontWeight: 500,
                  color: getModuleColor(i),
                  opacity: 0.55,
                  lineHeight: 1,
                  paddingTop: 2,
                  minWidth: 24,
                  textAlign: "right",
                }}
              >
                {mod.id}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 15,
                    fontWeight: 500,
                    color: INK,
                    marginBottom: 4,
                    lineHeight: 1.3,
                  }}
                >
                  {mod.title}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    fontSize: 13,
                    color: INK_MUTE,
                    lineHeight: 1.55,
                    marginBottom: 8,
                  }}
                >
                  {mod.description}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 10,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    color: INK_MUTE,
                  }}
                >
                  {mod.lessons.length}{" "}
                  {mod.lessons.length === 1 ? "lesson" : "lessons"}
                  {mod.quiz && <> · exam</>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
