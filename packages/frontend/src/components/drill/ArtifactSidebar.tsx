import React from "react";
import type {
  CaseStudyScenario,
  CaseStudyArtifact,
  CaseStudyGate,
  ReferenceClassArtifact,
  StructuredDisagreementArtifact,
  ConfidenceArtifact,
  PremortemArtifact,
  KillCriteriaArtifact,
  DecisionMemoArtifact,
} from "@pm-academy/shared";
import { T } from "../../theme";
import { GATE_KIND_LABELS } from "./labels";

interface Props {
  scenario: CaseStudyScenario;
  artifacts: Record<string, CaseStudyArtifact>;
  currentSceneId: string;
  accentColor: string;
}

function ArtifactSummary({
  gate,
  artifact,
  accentColor,
}: {
  gate: CaseStudyGate;
  artifact: CaseStudyArtifact | undefined;
  accentColor: string;
}) {
  const labelStyle: React.CSSProperties = {
    fontFamily: T.fontSans,
    fontSize: 9,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: T.inkMuted,
    marginBottom: 4,
  };
  const bodyStyle: React.CSSProperties = {
    fontFamily: T.fontSerif,
    fontSize: 12,
    color: T.ink,
    lineHeight: 1.55,
  };
  const containerStyle: React.CSSProperties = {
    padding: "10px 0",
    borderBottom: `0.5px solid ${T.paperRule}`,
  };

  if (!artifact) {
    return (
      <div style={containerStyle}>
        <div style={labelStyle}>{GATE_KIND_LABELS[gate.kind]}</div>
        <div
          style={{
            ...bodyStyle,
            color: T.inkMuted,
            fontStyle: "italic",
          }}
        >
          — not yet committed —
        </div>
      </div>
    );
  }

  switch (artifact.kind) {
    case "reference-class": {
      const a = artifact as ReferenceClassArtifact;
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Reference class</div>
          <div style={bodyStyle}>
            p10 <strong>{a.p10}w</strong> · p50{" "}
            <strong style={{ color: accentColor }}>{a.p50}w</strong> · p90{" "}
            <strong>{a.p90}w</strong>
          </div>
          {a.comparison && (
            <div
              style={{
                ...bodyStyle,
                fontSize: 11,
                color: T.inkLight,
                marginTop: 4,
                fontStyle: "italic",
              }}
            >
              {a.comparison}
            </div>
          )}
        </div>
      );
    }
    case "structured-disagreement": {
      const a = artifact as StructuredDisagreementArtifact;
      if (gate.kind !== "structured-disagreement") return null;
      const opt = gate.options.find((o) => o.id === a.optionId);
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Position</div>
          <div style={bodyStyle}>{opt?.label ?? a.optionId}</div>
          {a.justification && (
            <div
              style={{
                ...bodyStyle,
                fontSize: 11,
                color: T.inkLight,
                marginTop: 4,
                fontStyle: "italic",
              }}
            >
              {a.justification}
            </div>
          )}
        </div>
      );
    }
    case "confidence": {
      const a = artifact as ConfidenceArtifact;
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Confidence</div>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 18,
              fontWeight: 500,
              color: accentColor,
            }}
          >
            {a.value}%
          </div>
        </div>
      );
    }
    case "premortem": {
      const a = artifact as PremortemArtifact;
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Premortem reasons</div>
          <ol
            style={{
              ...bodyStyle,
              margin: 0,
              paddingLeft: 18,
            }}
          >
            {a.reasons
              .filter((r) => r.trim().length > 0)
              .map((r, i) => (
                <li key={i} style={{ marginBottom: 2 }}>
                  {r}
                </li>
              ))}
          </ol>
        </div>
      );
    }
    case "kill-criteria": {
      const a = artifact as KillCriteriaArtifact;
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Kill criteria</div>
          <ul
            style={{
              ...bodyStyle,
              margin: 0,
              paddingLeft: 18,
            }}
          >
            {a.criteria
              .filter((c) => c.trim().length > 0)
              .map((c, i) => (
                <li key={i} style={{ marginBottom: 2 }}>
                  {c}
                </li>
              ))}
          </ul>
        </div>
      );
    }
    case "decision-memo": {
      const a = artifact as DecisionMemoArtifact;
      if (gate.kind !== "decision-memo") return null;
      const opt = gate.options.find((o) => o.id === a.optionId);
      return (
        <div style={containerStyle}>
          <div style={labelStyle}>Decision</div>
          <div style={{ ...bodyStyle, color: accentColor, fontWeight: 500 }}>
            {opt?.label ?? a.optionId}
          </div>
          {a.rationale && (
            <div
              style={{
                ...bodyStyle,
                fontSize: 11,
                color: T.inkLight,
                marginTop: 4,
                fontStyle: "italic",
              }}
            >
              {a.rationale}
            </div>
          )}
        </div>
      );
    }
  }
}

export default function ArtifactSidebar({
  scenario,
  artifacts,
  currentSceneId,
  accentColor,
}: Props) {
  const scenes = scenario.scenes ?? [];
  const currentIdx = scenes.findIndex((s) => s.id === currentSceneId);

  return (
    <aside
      className="drill-sidebar"
      style={{
        position: "sticky",
        top: 24,
        maxHeight: "calc(100vh - 48px)",
        overflowY: "auto",
        background: T.paper,
        border: `0.5px solid ${T.paperRule}`,
        borderRadius: 10,
        padding: "20px 20px 8px",
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          color: accentColor,
          marginBottom: 4,
        }}
      >
        Your commitments
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 12,
          color: T.inkMuted,
          marginBottom: 16,
          lineHeight: 1.5,
        }}
      >
        What you've written down, scene by scene.
      </div>

      {scenes.map((scene, idx) => {
        const isPast = idx < currentIdx;
        const isCurrent = idx === currentIdx;
        const dim = !isPast && !isCurrent;
        return (
          <div
            key={scene.id}
            style={{
              marginBottom: 18,
              opacity: dim ? 0.35 : 1,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: isCurrent ? accentColor : T.inkLight,
                fontWeight: isCurrent ? 600 : 400,
                marginBottom: 6,
              }}
            >
              Scene {idx + 1} · {scene.title}
            </div>
            {scene.gates.map((g) => (
              <ArtifactSummary
                key={g.id}
                gate={g}
                artifact={artifacts[g.id]}
                accentColor={accentColor}
              />
            ))}
          </div>
        );
      })}
    </aside>
  );
}
