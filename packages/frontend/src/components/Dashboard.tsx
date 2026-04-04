import React from "react";
import { COURSE_DATA } from "@pm-academy/shared";
import type { PersonalizedContent } from "@pm-academy/shared";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

interface DashboardProps {
  profile: { domain: string } | null;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  personalizingCount: number;
  onNavigate: (view: ViewState) => void;
  onChangeDomain: () => void;
}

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

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "48px 32px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            color: "#E07A5F",
            letterSpacing: 4,
            fontSize: 16,
          }}
        >
          ◈ PM ACADEMY
        </div>
        <div style={{ color: "#888", fontSize: 14 }}>
          Welcome back{profile?.domain ? ` — ${profile.domain.slice(0, 50)}` : ""}
        </div>
      </div>

      {/* Domain card */}
      {profile && (
        <div
          style={{
            background: "#1a1a2e",
            borderRadius: 14,
            padding: 20,
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ color: "#666", fontSize: 12, marginBottom: 4 }}>
              YOUR DOMAIN
            </div>
            <div style={{ color: "#eee", fontSize: 15 }}>
              {profile.domain || "Generic (no domain set)"}
            </div>
          </div>
          <button
            onClick={onChangeDomain}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#888",
              borderRadius: 8,
              padding: "8px 16px",
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Change
          </button>
        </div>
      )}

      {/* Personalizing progress */}
      {personalizing && (
        <div
          style={{
            background: "#1a1a2e",
            borderRadius: 14,
            padding: 20,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              color: "#6A85B6",
              fontSize: 14,
              marginBottom: 10,
              fontWeight: 500,
            }}
          >
            Personalizing your course content — {personalizingCount}/{totalLessons}
          </div>
          <div
            style={{
              height: 6,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 3,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(personalizingCount / totalLessons) * 100}%`,
                background: "#6A85B6",
                borderRadius: 3,
                transition: "width 0.5s",
              }}
            />
          </div>
        </div>
      )}

      {/* Overall progress */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span style={{ color: "#888", fontSize: 14 }}>
            {completedLessons} of {totalLessons} lessons completed
          </span>
          <span style={{ color: "#888", fontSize: 14 }}>{completionPct}%</span>
        </div>
        <div
          style={{
            height: 6,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 3,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${completionPct}%`,
              background: "#E07A5F",
              borderRadius: 3,
              transition: "width 0.5s",
            }}
          />
        </div>
      </div>

      {/* Module cards */}
      {COURSE_DATA.map((mod) => {
        const moduleLessons = mod.lessons;
        const completedInModule = moduleLessons.filter(
          (l) => progress[l.id]?.completed
        ).length;
        const quizKey = `quiz-${mod.id}`;
        const quizProgress = progress[quizKey];

        return (
          <div
            key={mod.id}
            onClick={() => onNavigate({ module: mod.id })}
            style={{
              background: "#1a1a2e",
              borderRadius: 14,
              padding: 24,
              marginBottom: 16,
              borderLeft: `4px solid ${mod.color}`,
              cursor: "pointer",
              transition: "transform 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.borderLeftColor = mod.color;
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
                marginBottom: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    color: mod.color,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: 1,
                  }}
                >
                  MODULE {mod.id}
                </span>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#eee",
                    margin: 0,
                  }}
                >
                  {mod.title}
                </h3>
              </div>
            </div>
            <p
              style={{
                color: "#888",
                fontSize: 14,
                lineHeight: 1.5,
                margin: "0 0 12px",
              }}
            >
              {mod.description}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 13,
                color: "#666",
              }}
            >
              <span>
                {completedInModule}/{moduleLessons.length} lessons
              </span>
              {quizProgress?.quizScore != null && (
                <span>
                  Quiz: {quizProgress.quizScore}/{quizProgress.quizTotal}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
