import React from "react";
import { COURSE_DATA } from "@pm-academy/shared";
import type { PersonalizedContent } from "@pm-academy/shared";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

interface ModuleViewProps {
  moduleId: number;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  onNavigate: (view: ViewState) => void;
  onOpenCoach: (context?: { topic?: string; exercise?: string }) => void;
}

export default function ModuleView({
  moduleId,
  progress,
  personalizedContent,
  onNavigate,
  onOpenCoach,
}: ModuleViewProps) {
  const mod = COURSE_DATA.find((m) => m.id === moduleId)!;
  const quizKey = `quiz-${mod.id}`;
  const quizProgress = progress[quizKey];
  const personalizedIds = new Set(personalizedContent.map((p) => p.lessonId));

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "48px 32px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Back */}
      <div
        onClick={() => onNavigate("dashboard")}
        style={{
          color: "#888",
          cursor: "pointer",
          fontSize: 14,
          marginBottom: 32,
        }}
      >
        ← Back to Dashboard
      </div>

      {/* Module header */}
      <div style={{ marginBottom: 40 }}>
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
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28,
            fontWeight: 600,
            color: "#eee",
            margin: "8px 0 12px",
          }}
        >
          {mod.title}
        </h1>
        <p style={{ color: "#888", fontSize: 15, lineHeight: 1.5 }}>
          {mod.description}
        </p>
      </div>

      {/* Lessons */}
      {mod.lessons.map((lesson) => {
        const isCompleted = progress[lesson.id]?.completed;
        const isPersonalized = personalizedIds.has(lesson.id);

        return (
          <div
            key={lesson.id}
            onClick={() => onNavigate({ lesson: lesson.id })}
            style={{
              background: "#1a1a2e",
              borderRadius: 14,
              padding: 20,
              marginBottom: 12,
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.06)",
              transition: "border-color 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = mod.color;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
              e.currentTarget.style.transform = "translateY(0)";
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
                <div style={{ color: "#666", fontSize: 12, marginBottom: 4 }}>
                  LESSON {lesson.id}
                </div>
                <div style={{ color: "#eee", fontSize: 16, fontWeight: 500 }}>
                  {lesson.title}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {isPersonalized && (
                  <span
                    style={{
                      background: "rgba(106,133,182,0.15)",
                      color: "#6A85B6",
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 6,
                      letterSpacing: 0.5,
                    }}
                  >
                    PERSONALIZED
                  </span>
                )}
                {isCompleted && (
                  <span
                    style={{
                      color: "#81B29A",
                      fontSize: 18,
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Quiz card */}
      <div
        style={{
          background: "#1a1a2e",
          borderRadius: 14,
          padding: 20,
          marginTop: 24,
          border: "1px solid rgba(255,255,255,0.06)",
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
            <div style={{ color: mod.color, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
              MODULE QUIZ
            </div>
            <div style={{ color: "#eee", fontSize: 16, fontWeight: 500 }}>
              Module {mod.id} Quiz
            </div>
            {quizProgress?.quizScore != null && (
              <div style={{ color: "#888", fontSize: 13, marginTop: 4 }}>
                Score: {quizProgress.quizScore}/{quizProgress.quizTotal}
              </div>
            )}
          </div>
          <button
            onClick={() => onNavigate({ quiz: moduleId })}
            style={{
              background: mod.color,
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "10px 24px",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {quizProgress?.quizScore != null ? "Retake Quiz" : "Start Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
}
