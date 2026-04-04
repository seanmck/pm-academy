import React, { useState } from "react";
import { COURSE_DATA } from "@pm-academy/shared";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

interface QuizViewProps {
  moduleId: number;
  progress: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>;
  onComplete: (result: { quizScore: number; quizTotal: number }) => void;
  onNavigate: (view: ViewState) => void;
}

export default function QuizView({
  moduleId,
  progress,
  onComplete,
  onNavigate,
}: QuizViewProps) {
  const mod = COURSE_DATA.find((m) => m.id === moduleId)!;
  const questions = mod.quiz.questions;
  const moduleColor = mod.color;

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

  if (showResults) {
    const score = selectedAnswers.reduce<number>((acc, ans, i) => {
      return acc + (ans === questions[i].correctIndex ? 1 : 0);
    }, 0);

    return (
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "48px 32px",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div style={{ textAlign: "center", marginTop: 64 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 32,
              color: "#eee",
              marginBottom: 16,
            }}
          >
            Quiz Complete
          </h1>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: moduleColor,
              margin: "32px 0",
            }}
          >
            {score}/{questions.length}
          </div>
          <p style={{ color: "#888", fontSize: 16, marginBottom: 40 }}>
            {score === questions.length
              ? "Perfect score!"
              : score >= Math.ceil(questions.length / 2)
              ? "Good work! Review the lessons for topics you missed."
              : "Consider reviewing the module lessons and trying again."}
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <button
              onClick={handleRetake}
              style={{
                background: "transparent",
                color: moduleColor,
                border: `1px solid ${moduleColor}`,
                borderRadius: 8,
                padding: "12px 28px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Retake Quiz
            </button>
            <button
              onClick={() => onNavigate({ module: moduleId })}
              style={{
                background: moduleColor,
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: "12px 28px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Back to Module
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];
  const selected = selectedAnswers[currentQuestion];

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

      {/* Progress */}
      <div style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>
        Question {currentQuestion + 1} of {questions.length}
      </div>
      <div
        style={{
          height: 3,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 2,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            background: moduleColor,
            borderRadius: 2,
            transition: "width 0.3s",
          }}
        />
      </div>

      {/* Question */}
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20,
          color: "#eee",
          marginBottom: 28,
          lineHeight: 1.4,
        }}
      >
        {q.question}
      </h2>

      {/* Choices */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {q.choices.map((choice, i) => {
          let bg = "#1a1a2e";
          let borderColor = "rgba(255,255,255,0.06)";

          if (submitted) {
            if (i === q.correctIndex) {
              bg = "rgba(129,178,154,0.2)";
              borderColor = "#81B29A";
            } else if (i === selected && i !== q.correctIndex) {
              bg = "rgba(224,122,95,0.2)";
              borderColor = "#E07A5F";
            }
          } else if (i === selected) {
            borderColor = moduleColor;
            bg = `${moduleColor}15`;
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              style={{
                background: bg,
                border: `1px solid ${borderColor}`,
                borderRadius: 10,
                padding: 16,
                width: "100%",
                textAlign: "left",
                color: "#eee",
                fontSize: 15,
                fontFamily: "'DM Sans', sans-serif",
                cursor: submitted ? "default" : "pointer",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!submitted && i !== selected) {
                  e.currentTarget.style.borderColor = moduleColor;
                }
              }}
              onMouseLeave={(e) => {
                if (!submitted && i !== selected) {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                }
              }}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {/* Action button */}
      <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end" }}>
        {!submitted ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selected === null}
            style={{
              background: moduleColor,
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "12px 28px",
              fontWeight: 600,
              fontSize: 15,
              cursor: selected !== null ? "pointer" : "default",
              opacity: selected !== null ? 1 : 0.5,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            style={{
              background: moduleColor,
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "12px 28px",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {currentQuestion < questions.length - 1
              ? "Next Question"
              : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
}
