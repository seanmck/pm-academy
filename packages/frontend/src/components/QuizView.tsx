import React, { useState } from "react";
import { findModule } from "@pm-academy/shared";
import type { CaseStudyTierId } from "@pm-academy/shared";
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

interface QuizViewProps {
  courseId: string;
  moduleId: number;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  onComplete: (result: { quizScore: number; quizTotal: number }) => void;
  onNavigate: (view: ViewState) => void;
}

export default function QuizView({
  courseId,
  moduleId,
  progress,
  onComplete,
  onNavigate,
}: QuizViewProps) {
  const mod = findModule(courseId, moduleId)!;
  const questions = mod.quiz.questions;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (index: number) => {
    if (submitted) return;
    const next = [...selectedAnswers];
    next[currentQuestion] = index;
    setSelectedAnswers(next);
  };

  const handleSubmitAnswer = () => {
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSubmitted(false);
    } else {
      // Calculate score
      const score = selectedAnswers.reduce<number>((acc, ans, i) => {
        return acc + (ans === questions[i].correctIndex ? 1 : 0);
      }, 0);
      onComplete({ quizScore: score, quizTotal: questions.length });
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setSubmitted(false);
    setShowResults(false);
  };

  const moduleColor = MODULE_COLORS[mod.id - 1];

  const outerStyle: React.CSSProperties = {
    background: T.paperAlt,
    minHeight: "100vh",
    padding: "40px 24px",
  };

  const cardStyle: React.CSSProperties = {
    maxWidth: 720,
    margin: "0 auto",
    background: T.paper,
    border: `0.5px solid ${T.paperRule}`,
    borderRadius: 12,
    padding: "40px 40px 40px 100px",
    position: "relative",
  };

  const marginLineStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 72,
    width: "1px",
    background: T.marginLine,
  };

  if (showResults) {
    const score = selectedAnswers.reduce<number>((acc, ans, i) => {
      return acc + (ans === questions[i].correctIndex ? 1 : 0);
    }, 0);

    const feedbackText =
      score === questions.length
        ? "Perfect score!"
        : score >= Math.ceil(questions.length / 2)
        ? "Good work! Review the lessons for topics you missed."
        : "Consider reviewing the module lessons and trying again.";

    return (
      <div style={outerStyle}>
        <style>{`
          @media (max-width: 600px) {
            .margin-line { display: none !important; }
          }
        `}</style>
        <div style={cardStyle}>
          <div className="margin-line" style={marginLineStyle} />

          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 22,
              color: T.ink,
              marginBottom: 16,
              marginTop: 0,
            }}
          >
            Exam complete
          </h1>

          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 16,
              color: T.inkLight,
              marginBottom: 12,
            }}
          >
            You answered {score} of {questions.length} correctly
          </p>

          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 15,
              fontStyle: "italic",
              color: T.inkMuted,
              marginBottom: 32,
            }}
          >
            {feedbackText}
          </p>

          <div style={{ display: "flex", gap: 0, alignItems: "center" }}>
            <button
              onClick={handleRetake}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: T.accentDark,
                cursor: "pointer",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = "none";
              }}
            >
              Retake
            </button>
            <span
              style={{
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: T.inkMuted,
                margin: "0 8px",
              }}
            >
              ·
            </span>
            <button
              onClick={() => onNavigate({ course: courseId, module: moduleId })}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: T.accentDark,
                cursor: "pointer",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = "none";
              }}
            >
              Return to module
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];
  const selected = selectedAnswers[currentQuestion];

  return (
    <div style={outerStyle}>
      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>
      <div style={cardStyle}>
        <div className="margin-line" style={marginLineStyle} />

        {/* Breadcrumb */}
        <div
          onClick={() => onNavigate({ course: courseId, module: moduleId })}
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            color: T.accentDark,
            cursor: "pointer",
            marginBottom: 32,
            display: "inline-block",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.textDecoration = "none";
          }}
        >
          ← Module {moduleId}: {mod.title}
        </div>

        {/* Progress */}
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            fontStyle: "italic",
            color: T.inkMuted,
            marginBottom: 24,
          }}
        >
          Question {currentQuestion + 1} of {questions.length}
        </div>

        {/* Question */}
        <h2
          style={{
            fontFamily: T.fontSerif,
            fontSize: 18,
            color: T.ink,
            marginBottom: 28,
            marginTop: 0,
            lineHeight: 1.5,
          }}
        >
          {q.question}
        </h2>

        {/* Choices */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {q.choices.map((choice, i) => {
            let bg = "transparent";
            let borderLeft = "none";

            if (submitted) {
              if (i === q.correctIndex) {
                bg = T.successLight;
                borderLeft = `3px solid ${T.success}`;
              } else if (i === selected && i !== q.correctIndex) {
                bg = "rgba(212,168,154,0.1)";
                borderLeft = `3px solid ${T.accent}`;
              }
            } else if (i === selected) {
              bg = T.paperAlt;
              borderLeft = `3px solid ${moduleColor}`;
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                style={{
                  background: bg,
                  borderBottom: `0.5px solid ${T.paperRule}`,
                  borderTop: "none",
                  borderRight: "none",
                  borderLeft: borderLeft,
                  borderRadius: 0,
                  padding: 16,
                  width: "100%",
                  textAlign: "left",
                  fontFamily: T.fontSerif,
                  fontSize: 14,
                  color: T.inkLight,
                  cursor: submitted ? "default" : "pointer",
                  transition: "background 0.15s",
                  lineHeight: 1.5,
                }}
                onMouseEnter={(e) => {
                  if (!submitted && i !== selected) {
                    e.currentTarget.style.background = T.paperAlt;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!submitted && i !== selected) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {/* Action link */}
        <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end" }}>
          {!submitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selected === null}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: selected !== null ? T.accentDark : T.inkMuted,
                cursor: selected !== null ? "pointer" : "default",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                if (selected !== null) {
                  e.currentTarget.style.textDecoration = "underline";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = "none";
              }}
            >
              Submit answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: T.accentDark,
                cursor: "pointer",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = "none";
              }}
            >
              {currentQuestion < questions.length - 1 ? "Next question →" : "See results →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
