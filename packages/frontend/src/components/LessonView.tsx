import React from "react";
import { COURSE_DATA, VIDEOS } from "@pm-academy/shared";
import type { PersonalizedContent } from "@pm-academy/shared";
import { DIAGRAMS } from "../diagrams/index";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

interface LessonViewProps {
  lessonId: string;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  personalizedContent: PersonalizedContent[];
  onNavigate: (view: ViewState) => void;
  onMarkComplete: (lessonId: string) => void;
  onOpenCoach: (context?: { topic?: string; exercise?: string }) => void;
}

export default function LessonView({
  lessonId,
  progress,
  personalizedContent,
  onNavigate,
  onMarkComplete,
  onOpenCoach,
}: LessonViewProps) {
  const [moduleIdStr, lessonNumStr] = lessonId.split("-");
  const moduleId = parseInt(moduleIdStr, 10);
  const mod = COURSE_DATA.find((m) => m.id === moduleId)!;
  const lesson = mod.lessons.find((l) => l.id === lessonId)!;
  const isCompleted = progress[lessonId]?.completed;
  const personalized = personalizedContent.find((p) => p.lessonId === lessonId);
  const isPersonalized = !!personalized;
  const video = VIDEOS[lessonId];
  const DiagramComponent = DIAGRAMS[lessonId];

  // Find next lesson
  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = mod.lessons[lessonIndex + 1];

  const contentText = personalized?.content ?? lesson.content;
  const exerciseText = personalized?.exercise ?? lesson.exercise;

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
        onClick={() => onNavigate({ module: moduleId })}
        style={{
          color: "#888",
          cursor: "pointer",
          fontSize: 14,
          marginBottom: 32,
        }}
      >
        ← Back to Module {moduleId}
      </div>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ color: mod.color, fontSize: 13, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>
          MODULE {moduleId} — LESSON {lessonId}
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28,
            fontWeight: 600,
            color: "#eee",
            margin: "0 0 12px",
          }}
        >
          {lesson.title}
        </h1>
        <div style={{ display: "flex", gap: 8 }}>
          {isCompleted && (
            <span
              style={{
                background: "rgba(129,178,154,0.15)",
                color: "#81B29A",
                fontSize: 11,
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: 6,
              }}
            >
              COMPLETED
            </span>
          )}
          {isPersonalized && (
            <span
              style={{
                background: "rgba(106,133,182,0.15)",
                color: "#6A85B6",
                fontSize: 11,
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: 6,
              }}
            >
              PERSONALIZED
            </span>
          )}
        </div>
      </div>

      {/* Diagram */}
      {DiagramComponent && (
        <div style={{ marginBottom: 32, borderRadius: 14, overflow: "hidden" }}>
          <DiagramComponent />
        </div>
      )}

      {/* Content */}
      <div
        style={{
          background: "#1a1a2e",
          borderRadius: 14,
          padding: 28,
          marginBottom: 24,
          lineHeight: 1.7,
          fontSize: 15,
          color: "#ddd",
        }}
      >
        {!isPersonalized && !personalized && (
          <div
            style={{
              color: "#666",
              fontSize: 12,
              fontStyle: "italic",
              marginBottom: 16,
            }}
          >
            Personalized content may be generating. This is the standard version.
          </div>
        )}
        {contentText.split("\n").map((paragraph, i) => (
          <p key={i} style={{ marginBottom: 12 }}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Video */}
      {video && (
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              background: "#1a1a2e",
              borderRadius: 14,
              overflow: "hidden",
              marginBottom: 24,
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
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              style={{
                width: "100%",
                display: "block",
                height: 240,
                objectFit: "cover",
              }}
            />
            <div style={{ padding: 20 }}>
              <div style={{ color: "#eee", fontSize: 16, fontWeight: 500, marginBottom: 4 }}>
                {video.title}
              </div>
              <div style={{ color: "#888", fontSize: 13, marginBottom: 8 }}>
                {video.source}
              </div>
              <span
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#888",
                  fontSize: 11,
                  padding: "4px 10px",
                  borderRadius: 6,
                }}
              >
                Opens on YouTube ↗
              </span>
            </div>
          </div>
        </a>
      )}

      {/* Exercise */}
      <div
        style={{
          background: "#1a1a2e",
          borderRadius: 14,
          padding: 28,
          marginBottom: 32,
          borderLeft: `4px solid ${mod.color}`,
        }}
      >
        <div
          style={{
            color: mod.color,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 1,
            marginBottom: 12,
          }}
        >
          EXERCISE
        </div>
        <p style={{ color: "#ddd", fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>
          {exerciseText}
        </p>
        <button
          onClick={() =>
            onOpenCoach({ topic: lesson.title, exercise: exerciseText })
          }
          style={{
            background: "transparent",
            color: "#6A85B6",
            border: "1px solid #6A85B6",
            borderRadius: 8,
            padding: "10px 20px",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Discuss with AI Coach →
        </button>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          {!isCompleted && (
            <button
              onClick={() => onMarkComplete(lessonId)}
              style={{
                background: "#81B29A",
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: "12px 24px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Mark Complete ✓
            </button>
          )}
        </div>
        <div>
          {nextLesson ? (
            <button
              onClick={() => onNavigate({ lesson: nextLesson.id })}
              style={{
                background: mod.color,
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: "12px 24px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Next Lesson →
            </button>
          ) : (
            <button
              onClick={() => onNavigate({ module: moduleId })}
              style={{
                background: mod.color,
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: "12px 24px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Back to Module →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
