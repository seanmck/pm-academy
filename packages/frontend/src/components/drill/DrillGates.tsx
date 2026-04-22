import React from "react";
import type {
  CaseStudyGate,
  CaseStudyArtifact,
  ReferenceClassArtifact,
  StructuredDisagreementArtifact,
  ConfidenceArtifact,
  PremortemArtifact,
  KillCriteriaArtifact,
  DecisionMemoArtifact,
  ReferenceClassGate,
  StructuredDisagreementGate,
  ConfidenceGate,
  PremortemGate,
  KillCriteriaGate,
  DecisionMemoGate,
} from "@pm-academy/shared";
import { T } from "../../theme";

interface GateProps<G extends CaseStudyGate, A extends CaseStudyArtifact> {
  gate: G;
  artifact: A | undefined;
  onChange: (artifact: A) => void;
  accentColor: string;
  // Related artifact + its originating gate, shown alongside this gate so the
  // learner can see what they previously committed to. Present only for gates
  // with `referencesGateId`.
  referencedArtifact?: CaseStudyArtifact;
  referencedGate?: CaseStudyGate;
  // True when the gate's `optionalIfChosen` condition is satisfied by the
  // learner's current commitments — the card shows a hint that completing
  // this gate is no longer required to advance.
  optionalSkipped?: boolean;
}

// --- Shared primitives ---

const labelStyle: React.CSSProperties = {
  fontFamily: T.fontSans,
  fontSize: 11,
  letterSpacing: 1,
  textTransform: "uppercase",
  color: T.inkMuted,
  marginBottom: 8,
  display: "block",
};

const inputStyle: React.CSSProperties = {
  fontFamily: T.fontSerif,
  fontSize: 14,
  color: T.ink,
  background: T.paper,
  border: `0.5px solid ${T.paperRule}`,
  borderRadius: 6,
  padding: "10px 12px",
  width: "100%",
  boxSizing: "border-box",
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  minHeight: 72,
  resize: "vertical",
  fontFamily: T.fontSerif,
  lineHeight: 1.6,
};

function GateCard({
  title,
  prompt,
  children,
  accentColor,
  complete,
  optionalSkipped,
}: {
  title: string;
  prompt: string;
  children: React.ReactNode;
  accentColor: string;
  complete: boolean;
  optionalSkipped?: boolean;
}) {
  return (
    <div
      style={{
        background: T.paper,
        border: `0.5px solid ${complete ? accentColor : T.paperRule}`,
        borderLeft: `3px solid ${accentColor}`,
        borderRadius: 8,
        padding: "20px 24px",
        marginBottom: 16,
        transition: "border-color 150ms ease",
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          color: accentColor,
          marginBottom: 8,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{title}</span>
        {complete ? (
          <span style={{ color: T.success }}>{"✓ committed"}</span>
        ) : optionalSkipped ? (
          <span style={{ color: T.inkMuted }}>
            {"Optional given your position"}
          </span>
        ) : null}
      </div>
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 14,
          color: T.inkLight,
          lineHeight: 1.65,
          marginBottom: 14,
        }}
      >
        {prompt}
      </div>
      {children}
    </div>
  );
}

// --- Gate 1: Reference class ---

function ReferenceClassGateView({
  gate,
  artifact,
  onChange,
  accentColor,
  optionalSkipped,
}: GateProps<ReferenceClassGate, ReferenceClassArtifact>) {
  const a: ReferenceClassArtifact = artifact ?? {
    kind: "reference-class",
    estimate: 0,
    reasoning: "",
  };

  const update = (patch: Partial<ReferenceClassArtifact>) => {
    const next: ReferenceClassArtifact = { ...a, ...patch };
    onChange(next);
  };

  const complete = a.estimate > 0 && a.reasoning.trim().length > 0;

  return (
    <GateCard
      title="Reference class estimate"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
      optionalSkipped={optionalSkipped}
    >
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
        <div style={{ width: 140 }}>
          <label style={labelStyle}>Realistic estimate (weeks)</label>
          <input
            type="number"
            min={0}
            max={100}
            value={a.estimate || ""}
            onChange={(e) => update({ estimate: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>What in the priors points you there?</label>
          <textarea
            value={a.reasoning}
            onChange={(e) => update({ reasoning: e.target.value })}
            style={textareaStyle}
            placeholder="e.g. Smart Categories and Draft Assistant both promised 8 and shipped at 2x; nothing in the six shipped in 8 weeks."
          />
        </div>
      </div>
    </GateCard>
  );
}

// --- Gate 2: Structured disagreement ---

function StructuredDisagreementGateView({
  gate,
  artifact,
  onChange,
  accentColor,
  referencedArtifact,
  referencedGate,
}: GateProps<StructuredDisagreementGate, StructuredDisagreementArtifact>) {
  const selected = artifact?.optionId;
  const justification = artifact?.justification ?? "";
  const selectedOption = gate.options.find((o) => o.id === selected);
  const complete =
    !!selected &&
    (!selectedOption?.requiresJustification ||
      justification.trim().length > 0);

  const update = (optionId: string, just: string) => {
    onChange({
      kind: "structured-disagreement",
      optionId,
      justification: just,
    });
  };

  // When this gate references an earlier structured-disagreement, render the
  // learner's prior position + justification above the new options so they
  // can see what they're being asked to hold, soften, or abandon.
  const referencedPositionLabel =
    referencedGate?.kind === "structured-disagreement" &&
    referencedArtifact?.kind === "structured-disagreement"
      ? referencedGate.options.find(
          (o) => o.id === referencedArtifact.optionId,
        )?.label
      : undefined;
  const referencedJustification =
    referencedArtifact?.kind === "structured-disagreement"
      ? referencedArtifact.justification
      : undefined;

  return (
    <GateCard
      title="Written position"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
    >
      {referencedPositionLabel && (
        <div
          style={{
            background: T.paperAlt,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 6,
            padding: "12px 14px",
            marginBottom: 16,
          }}
        >
          <div style={{ ...labelStyle, marginBottom: 6 }}>
            Your earlier framing
          </div>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 13,
              color: T.ink,
              lineHeight: 1.6,
            }}
          >
            {referencedPositionLabel}
          </div>
          {referencedJustification && (
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 12,
                color: T.inkLight,
                marginTop: 6,
                lineHeight: 1.55,
              }}
            >
              "{referencedJustification}"
            </div>
          )}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {gate.options.map((opt) => (
          <label
            key={opt.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              border: `0.5px solid ${
                selected === opt.id ? accentColor : T.paperRule
              }`,
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: T.fontSerif,
              fontSize: 14,
              color: T.ink,
              background:
                selected === opt.id ? T.paperAlt : "transparent",
              transition: "border-color 150ms, background 150ms",
            }}
          >
            <input
              type="radio"
              name={gate.id}
              checked={selected === opt.id}
              onChange={() => update(opt.id, justification)}
              style={{ accentColor }}
            />
            {opt.label}
          </label>
        ))}
      </div>
      {selected && selectedOption?.requiresJustification && (
        <div style={{ marginTop: 14 }}>
          <label style={labelStyle}>Your justification</label>
          <textarea
            value={justification}
            onChange={(e) => update(selected, e.target.value)}
            style={textareaStyle}
            placeholder="What evidence or reasoning supports this position?"
          />
        </div>
      )}
    </GateCard>
  );
}

// --- Gate 3: Confidence ---

function ConfidenceGateView({
  gate,
  artifact,
  onChange,
  accentColor,
}: GateProps<ConfidenceGate, ConfidenceArtifact>) {
  const value = artifact?.value ?? Math.round((gate.min + gate.max) / 2);
  const complete = !!artifact;

  return (
    <GateCard
      title="Confidence"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <input
          type="range"
          min={gate.min}
          max={gate.max}
          value={value}
          onChange={(e) =>
            onChange({ kind: "confidence", value: Number(e.target.value) })
          }
          style={{ flex: 1, accentColor }}
        />
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 24,
            fontWeight: 500,
            color: T.ink,
            minWidth: 64,
            textAlign: "right",
          }}
        >
          {value}%
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: T.fontSans,
          fontSize: 11,
          color: T.inkMuted,
          marginTop: 6,
        }}
      >
        <span>{gate.min} — coin flip</span>
        <span>{gate.max} — near-certain</span>
      </div>
    </GateCard>
  );
}

// --- Gate 4: Premortem ---

function PremortemGateView({
  gate,
  artifact,
  onChange,
  accentColor,
}: GateProps<PremortemGate, PremortemArtifact>) {
  const reasons = artifact?.reasons ?? Array(gate.reasonCount).fill("");
  const filled = reasons.filter((r) => r.trim().length > 0).length;
  const complete = filled >= gate.reasonCount;

  const update = (idx: number, val: string) => {
    const next = reasons.slice();
    next[idx] = val;
    onChange({ kind: "premortem", reasons: next });
  };

  return (
    <GateCard
      title="Premortem"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
    >
      <div
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          color: T.inkLight,
          fontSize: 13,
          marginBottom: 12,
          padding: "10px 14px",
          background: T.paperAlt,
          borderRadius: 6,
        }}
      >
        {gate.framing}
      </div>
      {reasons.map((r, i) => (
        <div key={i} style={{ marginBottom: i < reasons.length - 1 ? 10 : 0 }}>
          <label style={labelStyle}>Reason {i + 1}</label>
          <textarea
            value={r}
            onChange={(e) => update(i, e.target.value)}
            style={{ ...textareaStyle, minHeight: 56 }}
            placeholder="What went wrong?"
          />
        </div>
      ))}
    </GateCard>
  );
}

// --- Gate 5: Kill criteria ---

function KillCriteriaGateView({
  gate,
  artifact,
  onChange,
  accentColor,
}: GateProps<KillCriteriaGate, KillCriteriaArtifact>) {
  const criteria =
    artifact?.criteria ?? Array(gate.minCriteria).fill("");
  const filled = criteria.filter((c) => c.trim().length > 0).length;
  const complete = filled >= gate.minCriteria;

  const update = (idx: number, val: string) => {
    const next = criteria.slice();
    next[idx] = val;
    onChange({ kind: "kill-criteria", criteria: next });
  };

  const addRow = () => {
    onChange({ kind: "kill-criteria", criteria: [...criteria, ""] });
  };

  return (
    <GateCard
      title="Kill criteria"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 11,
          color: T.inkMuted,
          marginBottom: 12,
        }}
      >
        Format: {gate.criteriaHint}
      </div>
      {criteria.map((c, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <label style={labelStyle}>Criterion {i + 1}</label>
          <textarea
            value={c}
            onChange={(e) => update(i, e.target.value)}
            style={{ ...textareaStyle, minHeight: 56 }}
            placeholder="metric + threshold + date"
          />
        </div>
      ))}
      <button
        onClick={addRow}
        style={{
          fontFamily: T.fontSans,
          fontSize: 12,
          color: accentColor,
          background: "transparent",
          border: `0.5px dashed ${accentColor}`,
          borderRadius: 6,
          padding: "8px 14px",
          cursor: "pointer",
        }}
      >
        + Add another criterion
      </button>
    </GateCard>
  );
}

// --- Gate 6: Decision memo ---

function DecisionMemoGateView({
  gate,
  artifact,
  onChange,
  accentColor,
  referencedArtifact,
}: GateProps<DecisionMemoGate, DecisionMemoArtifact>) {
  const selected = artifact?.optionId;
  const rationale = artifact?.rationale ?? "";
  const complete = !!selected && rationale.trim().length > 0;

  const update = (optionId: string, rat: string) => {
    onChange({ kind: "decision-memo", optionId, rationale: rat });
  };

  return (
    <GateCard
      title="Decision memo"
      prompt={gate.prompt}
      accentColor={accentColor}
      complete={complete}
    >
      {referencedArtifact?.kind === "kill-criteria" && (
        <div
          style={{
            background: T.paperAlt,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 6,
            padding: "12px 14px",
            marginBottom: 16,
          }}
        >
          <div style={{ ...labelStyle, marginBottom: 6 }}>
            Your Scene 3 kill criteria
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              fontFamily: T.fontSerif,
              fontSize: 13,
              color: T.ink,
              lineHeight: 1.65,
            }}
          >
            {referencedArtifact.criteria.map((c, i) => (
              <li key={i}>{c || <em>(blank)</em>}</li>
            ))}
          </ul>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {gate.options.map((opt) => (
          <label
            key={opt.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              border: `0.5px solid ${
                selected === opt.id ? accentColor : T.paperRule
              }`,
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: T.fontSerif,
              fontSize: 14,
              color: T.ink,
              background:
                selected === opt.id ? T.paperAlt : "transparent",
              transition: "border-color 150ms, background 150ms",
            }}
          >
            <input
              type="radio"
              name={gate.id}
              checked={selected === opt.id}
              onChange={() => update(opt.id, rationale)}
              style={{ accentColor }}
            />
            {opt.label}
          </label>
        ))}
      </div>
      <label style={labelStyle}>Rationale</label>
      <textarea
        value={rationale}
        onChange={(e) => selected && update(selected, e.target.value)}
        style={textareaStyle}
        placeholder="Reference your kill criteria and explain what changed vs. your premortem."
        disabled={!selected}
      />
    </GateCard>
  );
}

// --- Dispatcher ---

export function GateView({
  gate,
  artifact,
  onChange,
  accentColor,
  referencedArtifact,
  referencedGate,
  optionalSkipped,
}: {
  gate: CaseStudyGate;
  artifact: CaseStudyArtifact | undefined;
  onChange: (artifact: CaseStudyArtifact) => void;
  accentColor: string;
  referencedArtifact?: CaseStudyArtifact;
  referencedGate?: CaseStudyGate;
  optionalSkipped?: boolean;
}) {
  switch (gate.kind) {
    case "reference-class":
      return (
        <ReferenceClassGateView
          gate={gate}
          artifact={artifact as ReferenceClassArtifact | undefined}
          onChange={onChange as (a: ReferenceClassArtifact) => void}
          accentColor={accentColor}
          optionalSkipped={optionalSkipped}
        />
      );
    case "structured-disagreement":
      return (
        <StructuredDisagreementGateView
          gate={gate}
          artifact={artifact as StructuredDisagreementArtifact | undefined}
          onChange={onChange as (a: StructuredDisagreementArtifact) => void}
          accentColor={accentColor}
          referencedArtifact={referencedArtifact}
          referencedGate={referencedGate}
        />
      );
    case "confidence":
      return (
        <ConfidenceGateView
          gate={gate}
          artifact={artifact as ConfidenceArtifact | undefined}
          onChange={onChange as (a: ConfidenceArtifact) => void}
          accentColor={accentColor}
        />
      );
    case "premortem":
      return (
        <PremortemGateView
          gate={gate}
          artifact={artifact as PremortemArtifact | undefined}
          onChange={onChange as (a: PremortemArtifact) => void}
          accentColor={accentColor}
        />
      );
    case "kill-criteria":
      return (
        <KillCriteriaGateView
          gate={gate}
          artifact={artifact as KillCriteriaArtifact | undefined}
          onChange={onChange as (a: KillCriteriaArtifact) => void}
          accentColor={accentColor}
        />
      );
    case "decision-memo":
      return (
        <DecisionMemoGateView
          gate={gate}
          artifact={artifact as DecisionMemoArtifact | undefined}
          onChange={onChange as (a: DecisionMemoArtifact) => void}
          accentColor={accentColor}
          referencedArtifact={referencedArtifact}
        />
      );
  }
}

// --- Completeness checker (used by the parent to decide when to advance) ---

export function isGateComplete(
  gate: CaseStudyGate,
  artifact: CaseStudyArtifact | undefined,
): boolean {
  if (!artifact) return false;
  switch (gate.kind) {
    case "reference-class": {
      const a = artifact as ReferenceClassArtifact;
      return a.estimate > 0 && a.reasoning.trim().length > 0;
    }
    case "structured-disagreement": {
      const a = artifact as StructuredDisagreementArtifact;
      const opt = gate.options.find((o) => o.id === a.optionId);
      if (!opt) return false;
      return !opt.requiresJustification || a.justification.trim().length > 0;
    }
    case "confidence":
      return true;
    case "premortem": {
      const a = artifact as PremortemArtifact;
      const filled = a.reasons.filter((r) => r.trim().length > 0).length;
      return filled >= gate.reasonCount;
    }
    case "kill-criteria": {
      const a = artifact as KillCriteriaArtifact;
      const filled = a.criteria.filter((c) => c.trim().length > 0).length;
      return filled >= gate.minCriteria;
    }
    case "decision-memo": {
      const a = artifact as DecisionMemoArtifact;
      return !!a.optionId && a.rationale.trim().length > 0;
    }
  }
}
