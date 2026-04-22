import React from "react";
import type { CaseStudyTier, CaseStudyProgress } from "@pm-academy/shared";
import { T } from "../theme";

interface ScenarioPickerProps {
  tier: CaseStudyTier;
  caseStudyProgress: CaseStudyProgress[];
  onSelectScenario: (scenarioId: string) => void;
  onBack: () => void;
}

const TIER_COLORS: Record<string, string> = {
  foundations: "#C4816E",
  intermediate: "#8DAF96",
  advanced: "#8295AD",
  "bias-drills": "#9A7B5C",
};

export default function ScenarioPicker({
  tier,
  caseStudyProgress,
  onSelectScenario,
  onBack,
}: ScenarioPickerProps) {
  const tierColor = TIER_COLORS[tier.id] || T.accentDark;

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
          padding: "48px 40px",
          position: "relative",
        }}
      >
        {/* Breadcrumb */}
        <div
          onClick={onBack}
          style={{
            fontFamily: T.fontSans,
            fontSize: 12,
            color: T.accentDark,
            cursor: "pointer",
            marginBottom: 24,
          }}
        >
          ← Back to Dashboard
        </div>

        {/* Header */}
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            color: tierColor,
            textTransform: "uppercase" as const,
            marginBottom: 8,
          }}
        >
          CASE STUDY
        </div>
        <h1
          style={{
            fontFamily: T.fontSerif,
            fontSize: 26,
            fontWeight: 500,
            color: T.ink,
            margin: "0 0 8px",
          }}
        >
          {tier.title}
        </h1>
        <p
          style={{
            fontFamily: T.fontSerif,
            fontSize: 14,
            fontStyle: "italic",
            color: T.inkMuted,
            margin: "0 0 32px",
          }}
        >
          {tier.description}
        </p>

        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 11,
            letterSpacing: 1,
            color: T.inkMuted,
            textTransform: "uppercase" as const,
            marginBottom: 16,
          }}
        >
          Choose a scenario
        </div>

        {/* Scenario cards */}
        {tier.scenarios.map((scenario) => {
          const completed = caseStudyProgress.some(
            (p) => p.scenarioId === scenario.id && p.completed,
          );

          return (
            <div
              key={scenario.id}
              onClick={() => onSelectScenario(scenario.id)}
              style={{
                border: `0.5px solid ${T.paperRule}`,
                borderRadius: 10,
                padding: "20px 24px",
                marginBottom: 12,
                cursor: "pointer",
                transition: "background 150ms ease, border-color 150ms ease",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.paperAlt;
                e.currentTarget.style.borderColor = tierColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = T.paperRule;
              }}
            >
              {completed && (
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 16,
                    fontFamily: T.fontSans,
                    fontSize: 10,
                    letterSpacing: 1,
                    color: T.success,
                    textTransform: "uppercase" as const,
                  }}
                >
                  Completed
                </div>
              )}

              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 18,
                  fontWeight: 500,
                  color: T.ink,
                  marginBottom: 6,
                }}
              >
                {scenario.title}
              </div>

              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 13,
                  color: T.inkLight,
                  marginBottom: 12,
                  lineHeight: 1.5,
                }}
              >
                {scenario.premise}
              </div>

              {/* Competency tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  marginBottom: 8,
                }}
              >
                {scenario.competencies.map((comp) => (
                  <span
                    key={comp}
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 10,
                      color: T.inkLight,
                      background: T.paperAlt,
                      border: `0.5px solid ${T.paperRule}`,
                      borderRadius: 12,
                      padding: "3px 10px",
                    }}
                  >
                    {comp}
                  </span>
                ))}
              </div>

              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  color: T.inkMuted,
                }}
              >
                ~{scenario.estimatedMinutes} min
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
