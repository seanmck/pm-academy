import React, { useEffect, useMemo, useRef, useState } from "react";
import type {
  CaseStudyScenario,
  CaseStudyArtifact,
  CaseStudyGate,
  CaseStudyScene,
  CaseStudyStakeholder,
  ReferenceClassArtifact,
  ConfidenceArtifact,
  KillCriteriaArtifact,
  DecisionMemoArtifact,
} from "@pm-academy/shared";
import {
  loadDrillState,
  saveDrillState,
  requestDrillDebrief,
  getPersonalizedNarration,
  personalizeNarration,
} from "../services/api";
import { T } from "../theme";
import { GateView, isGateComplete } from "./drill/DrillGates";
import ArtifactSidebar from "./drill/ArtifactSidebar";
import { GATE_KIND_LABELS } from "./drill/labels";

interface Props {
  scenario: CaseStudyScenario;
  onComplete: (competencies: string[]) => void;
  onBack: () => void;
}

type Phase = "setup" | "drill" | "complete";

const DRILL_ACCENT = "#9A7B5C";

function findGateInScenario(
  scenario: CaseStudyScenario,
  gateId: string,
): CaseStudyGate | undefined {
  for (const scene of scenario.scenes ?? []) {
    const g = scene.gates.find((x) => x.id === gateId);
    if (g) return g;
  }
  return undefined;
}

export default function CaseStudyDrillView({
  scenario,
  onComplete,
  onBack,
}: Props) {
  const scenes = useMemo<CaseStudyScene[]>(
    () => scenario.scenes ?? [],
    [scenario.scenes],
  );
  const [phase, setPhase] = useState<Phase>("setup");
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [artifacts, setArtifacts] = useState<
    Record<string, CaseStudyArtifact>
  >({});
  const [debrief, setDebrief] = useState<string>("");
  const [debriefLoading, setDebriefLoading] = useState(false);
  const [debriefError, setDebriefError] = useState<string | null>(null);
  const [stateHydrated, setStateHydrated] = useState(false);
  const [personalizedNarrations, setPersonalizedNarrations] = useState<
    Record<string, string>
  >({});

  // Hydrate drill state from the server on mount. If the learner previously
  // finished, skip straight to the complete phase with the saved debrief.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const state = await loadDrillState(scenario.id);
        if (cancelled) return;
        if (state) {
          setArtifacts(state.artifacts ?? {});
          if (state.completed) {
            setDebrief(state.debrief ?? "");
            setPhase("complete");
          } else {
            const idx = scenes.findIndex((s) => s.id === state.currentSceneId);
            if (idx >= 0) setCurrentSceneIdx(idx);
            // Stay in setup phase so learner confirms resume with the briefing.
          }
        }
      } catch {
        // Non-fatal — fresh start.
      } finally {
        if (!cancelled) setStateHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [scenario.id, scenes]);

  // Fetch or trigger personalized narrations (non-blocking).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Try cached first
        const cached = await getPersonalizedNarration(scenario.id);
        if (cancelled) return;
        if (cached) {
          setPersonalizedNarrations(cached);
          return;
        }
        // Trigger personalization in background
        const result = await personalizeNarration(scenario.id);
        if (cancelled) return;
        if (result.narrations) {
          setPersonalizedNarrations(result.narrations);
        }
      } catch {
        // Non-fatal — static narration is fine
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [scenario.id]);

  // Debounced autosave of drill state to the server.
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!stateHydrated) return;
    if (phase === "complete") return;
    if (phase === "setup" && Object.keys(artifacts).length === 0) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const sceneId = scenes[currentSceneIdx]?.id;
      if (!sceneId) return;
      saveDrillState(scenario.id, {
        currentSceneId: sceneId,
        artifacts,
        completed: false,
      }).catch(() => {
        // Non-fatal — next change triggers another attempt.
      });
    }, 600);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [artifacts, currentSceneIdx, phase, scenario.id, scenes, stateHydrated]);

  const currentScene = scenes[currentSceneIdx];

  const allGatesInScene = currentScene?.gates ?? [];
  const isGateOptionallySkipped = (g: CaseStudyGate): boolean => {
    if (!g.optionalIfChosen) return false;
    const ref = artifacts[g.optionalIfChosen.gateId];
    return (
      ref?.kind === "structured-disagreement" &&
      g.optionalIfChosen.optionIds.includes(ref.optionId)
    );
  };
  const sceneComplete = allGatesInScene.every(
    (g) => isGateComplete(g, artifacts[g.id]) || isGateOptionallySkipped(g),
  );

  const handleGateChange = (gateId: string, artifact: CaseStudyArtifact) => {
    setArtifacts((prev) => ({ ...prev, [gateId]: artifact }));
  };

  const handleAdvance = async () => {
    if (currentSceneIdx + 1 < scenes.length) {
      setCurrentSceneIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Final scene done — request debrief, then transition to complete.
      setPhase("complete");
      setDebriefLoading(true);
      setDebriefError(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      try {
        const result = await requestDrillDebrief(scenario.id, artifacts);
        setDebrief(result.debrief);
        onComplete(result.competencies);
      } catch {
        setDebriefError(
          "We couldn't generate your debrief right now. Your commitments are still saved — try refreshing this page in a minute.",
        );
      } finally {
        setDebriefLoading(false);
      }
    }
  };

  // --- SETUP PHASE ---
  if (phase === "setup") {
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
          }}
        >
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
            ← Back to Scenarios
          </div>

          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              letterSpacing: 1.5,
              color: DRILL_ACCENT,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Case Study · Drill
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
            {scenario.title}
          </h1>

          <div
            style={{
              display: "flex",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                color: T.inkMuted,
              }}
            >
              ~{scenario.estimatedMinutes} min
            </span>
            <span
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                color: T.inkMuted,
              }}
            >
              {scenes.length} scenes ·{" "}
              {scenes.reduce((sum, s) => sum + s.gates.length, 0)} decisions
            </span>
          </div>

          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              color: T.inkLight,
              lineHeight: 1.75,
              marginBottom: 28,
              whiteSpace: "pre-line",
            }}
          >
            {personalizedNarrations["__briefing__"] ?? scenario.briefing}
          </div>

          <div
            style={{
              background: T.paperAlt,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: 20,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                letterSpacing: 1,
                color: T.inkMuted,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              How this drill works
            </div>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 13,
                color: T.inkLight,
                lineHeight: 1.7,
              }}
            >
              Each scene presents new information and one or more decision
              gates. At each gate, you produce a written artifact — a reference
              class, a confidence number, a premortem, kill criteria, a
              decision memo. Your commitments are visible in the sidebar as you
              go. Later scenes read back what you wrote in earlier ones, and
              the final debrief compares your commitments to each other.
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: T.inkMuted,
                marginBottom: 10,
              }}
            >
              The cast
            </div>
            <CastStrip stakeholders={scenario.stakeholders} />
          </div>

          <button
            onClick={() => setPhase("drill")}
            style={{
              fontFamily: T.fontSans,
              fontSize: 14,
              fontWeight: 500,
              color: T.paper,
              background: DRILL_ACCENT,
              border: "none",
              borderRadius: 6,
              padding: "12px 28px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            {Object.keys(artifacts).length > 0
              ? `Resume drill — Scene ${currentSceneIdx + 1} →`
              : "Begin drill →"}
          </button>
        </div>
      </div>
    );
  }

  // --- DRILL PHASE ---
  if (phase === "drill" && currentScene) {
    return (
      <div
        style={{
          background: T.paperAlt,
          minHeight: "100vh",
          padding: "32px 24px",
        }}
      >
        <style>{`
          @media (max-width: 960px) {
            .drill-layout {
              grid-template-columns: 1fr !important;
            }
            .drill-sidebar {
              position: static !important;
              max-height: none !important;
              order: 2;
            }
            .drill-main {
              order: 1;
              padding: 24px 20px !important;
            }
          }
        `}</style>
        <div
          className="drill-layout"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 320px",
            gap: 32,
            alignItems: "start",
          }}
        >
          {/* Main scene column */}
          <div
            className="drill-main"
            style={{
              background: T.paper,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 12,
              padding: "32px 40px",
            }}
          >
            <div
              onClick={onBack}
              style={{
                fontFamily: T.fontSans,
                fontSize: 12,
                color: T.accentDark,
                cursor: "pointer",
                marginBottom: 20,
              }}
            >
              ← Exit drill
            </div>

            {/* Scene progress indicator */}
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 20,
              }}
            >
              {scenes.map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 3,
                    borderRadius: 2,
                    background:
                      idx <= currentSceneIdx
                        ? DRILL_ACCENT
                        : T.paperRule,
                  }}
                />
              ))}
            </div>

            <CastStrip stakeholders={scenario.stakeholders} compact />

            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1.5,
                color: DRILL_ACCENT,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Scene {currentSceneIdx + 1} of {scenes.length}
            </div>

            <h1
              style={{
                fontFamily: T.fontSerif,
                fontSize: 24,
                fontWeight: 500,
                color: T.ink,
                margin: "0 0 20px",
              }}
            >
              {currentScene.title}
            </h1>

            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 15,
                color: T.inkLight,
                lineHeight: 1.8,
                marginBottom: 32,
                whiteSpace: "pre-line",
              }}
            >
              {personalizedNarrations[currentScene.id] ?? currentScene.narration}
            </div>

            {/* Gates */}
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: T.inkMuted,
                marginBottom: 16,
                paddingBottom: 8,
                borderBottom: `0.5px solid ${T.paperRule}`,
              }}
            >
              Decision point{currentScene.gates.length > 1 ? "s" : ""}
            </div>

            {currentScene.gates.map((gate) => {
              const referencedArtifact = gate.referencesGateId
                ? artifacts[gate.referencesGateId]
                : undefined;
              const referencedGate = gate.referencesGateId
                ? findGateInScenario(scenario, gate.referencesGateId)
                : undefined;
              return (
                <GateView
                  key={gate.id}
                  gate={gate}
                  artifact={artifacts[gate.id]}
                  onChange={(a) => handleGateChange(gate.id, a)}
                  accentColor={DRILL_ACCENT}
                  referencedArtifact={referencedArtifact}
                  referencedGate={referencedGate}
                  optionalSkipped={isGateOptionallySkipped(gate)}
                />
              );
            })}

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 24,
              }}
            >
              <button
                onClick={handleAdvance}
                disabled={!sceneComplete}
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 14,
                  fontWeight: 500,
                  color: T.paper,
                  background: sceneComplete ? DRILL_ACCENT : T.inkMuted,
                  border: "none",
                  borderRadius: 6,
                  padding: "12px 24px",
                  cursor: sceneComplete ? "pointer" : "not-allowed",
                  opacity: sceneComplete ? 1 : 0.6,
                }}
              >
                {currentSceneIdx + 1 < scenes.length
                  ? "Advance to next scene →"
                  : "Finish drill →"}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <ArtifactSidebar
            scenario={scenario}
            artifacts={artifacts}
            currentSceneId={currentScene.id}
            accentColor={DRILL_ACCENT}
          />
        </div>
      </div>
    );
  }

  // --- COMPLETE PHASE ---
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
          maxWidth: 820,
          margin: "0 auto",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "48px 40px",
        }}
      >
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
          ← Back to Scenarios
        </div>

        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 10,
            letterSpacing: 1.5,
            color: DRILL_ACCENT,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Drill complete
        </div>
        <h1
          style={{
            fontFamily: T.fontSerif,
            fontSize: 26,
            fontWeight: 500,
            color: T.ink,
            margin: "0 0 24px",
          }}
        >
          Debrief
        </h1>

        {/* LLM-generated bias-aware debrief */}
        <div
          style={{
            marginBottom: 36,
            padding: "24px 28px",
            background: T.paperAlt,
            border: `0.5px solid ${T.paperRule}`,
            borderLeft: `3px solid ${DRILL_ACCENT}`,
            borderRadius: 8,
            fontFamily: T.fontSerif,
            fontSize: 15,
            color: T.ink,
            lineHeight: 1.8,
            whiteSpace: "pre-wrap",
          }}
        >
          {debriefLoading && (
            <div
              style={{
                fontStyle: "italic",
                color: T.inkMuted,
                fontSize: 14,
              }}
            >
              Reading your commitments and writing your debrief…
            </div>
          )}
          {debriefError && !debrief && (
            <>
              <div
                style={{
                  color: T.accentDark,
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                {debriefError}
              </div>
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: T.inkMuted,
                  marginBottom: 10,
                }}
              >
                Quick self-checks
              </div>
              <QuickSelfChecks artifacts={artifacts} />
            </>
          )}
          {debrief && renderDebriefMarkdown(debrief)}
        </div>

        {/* Artifact review — always shown */}
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 11,
            letterSpacing: 1,
            textTransform: "uppercase",
            color: T.inkMuted,
            marginBottom: 12,
            paddingBottom: 6,
            borderBottom: `0.5px solid ${T.paperRule}`,
          }}
        >
          What you wrote, scene by scene
        </div>

        {scenes.map((scene, idx) => (
          <div key={scene.id} style={{ marginBottom: 28 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: DRILL_ACCENT,
                marginBottom: 6,
              }}
            >
              Scene {idx + 1}
            </div>
            <h2
              style={{
                fontFamily: T.fontSerif,
                fontSize: 17,
                fontWeight: 500,
                color: T.ink,
                margin: "0 0 12px",
              }}
            >
              {scene.title}
            </h2>
            {scene.gates.map((gate) => {
              const artifact = artifacts[gate.id];
              return (
                <div
                  key={gate.id}
                  style={{
                    padding: "12px 0",
                    borderTop: `0.5px solid ${T.paperRule}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 10,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      color: T.inkMuted,
                      marginBottom: 6,
                    }}
                  >
                    {GATE_KIND_LABELS[gate.kind]}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 14,
                      color: T.ink,
                      lineHeight: 1.7,
                    }}
                  >
                    {renderArtifactForDebrief(artifact, gate)}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// Compact cast list shown at the top of each scene and in the setup phase,
// so the learner always knows who's who without flipping back to the
// briefing. Scene narrations drop first names expecting this to be visible.
function CastStrip({
  stakeholders,
  compact = false,
}: {
  stakeholders: CaseStudyStakeholder[];
  compact?: boolean;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(${compact ? 110 : 140}px, 1fr))`,
        columnGap: compact ? 12 : 16,
        rowGap: compact ? 16 : 22,
        padding: compact ? "10px 14px" : "14px 18px",
        background: T.paperAlt,
        border: `0.5px solid ${T.paperRule}`,
        borderRadius: 8,
        marginBottom: compact ? 20 : 0,
      }}
    >
      {stakeholders.map((s) => (
        <div
          key={s.name}
          style={{
            fontSize: compact ? 11 : 12,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontWeight: 500,
              color: T.ink,
              fontSize: compact ? 12 : 13,
            }}
          >
            {s.name}
          </div>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              color: T.inkMuted,
              fontSize: compact ? 11 : 12,
              marginTop: 1,
            }}
          >
            {s.role}
          </div>
        </div>
      ))}
    </div>
  );
}

// Minimal renderer for the LLM debrief: splits on double-newline into
// paragraphs, and renders **bold** / *italic* inline. Not a full markdown
// engine — just enough to make the debrief readable.
function renderDebriefMarkdown(text: string): React.ReactNode {
  const paragraphs = text.split(/\n{2,}/g);
  return paragraphs.map((p, i) => (
    <p
      key={i}
      style={{
        margin: i === 0 ? "0 0 1em" : "1em 0",
      }}
    >
      {renderInlineMarkdown(p)}
    </p>
  ));
}

function renderInlineMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return (
        <strong key={i} style={{ fontWeight: 600 }}>
          {p.slice(2, -2)}
        </strong>
      );
    }
    const subParts = p.split(/(\*[^*\n]+\*)/g);
    return (
      <React.Fragment key={i}>
        {subParts.map((sp, j) => {
          if (sp.length > 2 && sp.startsWith("*") && sp.endsWith("*")) {
            return <em key={j}>{sp.slice(1, -1)}</em>;
          }
          return <React.Fragment key={j}>{sp}</React.Fragment>;
        })}
      </React.Fragment>
    );
  });
}

function renderArtifactForDebrief(
  artifact: CaseStudyArtifact | undefined,
  gate: CaseStudyGate,
): React.ReactNode {
  if (!artifact) {
    return (
      <span style={{ color: T.inkMuted, fontStyle: "italic" }}>
        (no response)
      </span>
    );
  }
  switch (artifact.kind) {
    case "reference-class":
      return (
        <>
          <div>
            Realistic estimate: <strong>{artifact.estimate} weeks</strong>
          </div>
          {artifact.reasoning && (
            <div style={{ marginTop: 4, color: T.inkLight }}>
              "{artifact.reasoning}"
            </div>
          )}
        </>
      );
    case "structured-disagreement": {
      const label =
        gate.kind === "structured-disagreement"
          ? gate.options.find((o) => o.id === artifact.optionId)?.label
          : undefined;
      return (
        <>
          <div>
            <strong>{label ?? artifact.optionId}</strong>
          </div>
          {artifact.justification && (
            <div style={{ marginTop: 4, color: T.inkLight }}>
              "{artifact.justification}"
            </div>
          )}
        </>
      );
    }
    case "confidence":
      return <strong>{artifact.value}%</strong>;
    case "premortem":
      return (
        <ol style={{ margin: 0, paddingLeft: 20 }}>
          {artifact.reasons
            .filter((r) => r.trim().length > 0)
            .map((r, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {r}
              </li>
            ))}
        </ol>
      );
    case "kill-criteria":
      return (
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {artifact.criteria
            .filter((c) => c.trim().length > 0)
            .map((c, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {c}
              </li>
            ))}
        </ul>
      );
    case "decision-memo": {
      const label =
        gate.kind === "decision-memo"
          ? gate.options.find((o) => o.id === artifact.optionId)?.label
          : undefined;
      return (
        <>
          <div>
            <strong>{label ?? artifact.optionId}</strong>
          </div>
          {artifact.rationale && (
            <div style={{ marginTop: 4, color: T.inkLight }}>
              "{artifact.rationale}"
            </div>
          )}
        </>
      );
    }
  }
}

// Simple consistency checks computed client-side so Phase 2 debrief
// surfaces *some* cross-commitment analysis. Phase 3 replaces this with
// the LLM-generated bias-aware debrief.
function QuickSelfChecks({
  artifacts,
}: {
  artifacts: Record<string, CaseStudyArtifact>;
}) {
  const checks: { label: string; body: React.ReactNode }[] = [];

  // Find artifacts by kind.
  const referenceClass = Object.values(artifacts).find(
    (a) => a.kind === "reference-class",
  ) as ReferenceClassArtifact | undefined;
  const confidence = Object.values(artifacts).find(
    (a) => a.kind === "confidence",
  ) as ConfidenceArtifact | undefined;
  const killCriteria = Object.values(artifacts).find(
    (a) => a.kind === "kill-criteria",
  ) as KillCriteriaArtifact | undefined;
  const decisionMemo = Object.values(artifacts).find(
    (a) => a.kind === "decision-memo",
  ) as DecisionMemoArtifact | undefined;

  // Calibration check: confidence vs reference-class estimate.
  if (referenceClass && confidence) {
    const estimate = referenceClass.estimate;
    const committedWeeks = 8;
    const gap = committedWeeks < estimate ? estimate - committedWeeks : 0;
    if (gap > 0 && confidence.value >= 80) {
      checks.push({
        label: "Calibration",
        body: (
          <>
            You committed to an 8-week date but your own reference-class
            estimate was <strong>{estimate} weeks</strong> — a{" "}
            <strong>{gap}-week</strong> gap. You then stated{" "}
            <strong>{confidence.value}%</strong> confidence. The reference
            class you wrote yourself would have predicted a lower number.
          </>
        ),
      });
    } else if (confidence.value < 70) {
      checks.push({
        label: "Calibration",
        body: (
          <>
            Your confidence ({confidence.value}%) is below the 80%+ that
            teams typically commit to publicly. That's a sign you weighted
            the reference class rather than the room.
          </>
        ),
      });
    }
  }

  // Consistency check: decision memo vs kill criteria.
  if (killCriteria && decisionMemo) {
    if (decisionMemo.optionId === "push-on") {
      checks.push({
        label: "Consistency check",
        body: (
          <>
            You chose to <strong>push on</strong>. Re-read the kill criteria
            you wrote in Scene 3 — did the week-4 signals cross any of them?
            If yes, you're watching sunk cost in action. If no, the criteria
            held.
          </>
        ),
      });
    } else {
      checks.push({
        label: "Consistency check",
        body: (
          <>
            You chose to <strong>{decisionMemo.optionId}</strong>. Your
            Scene 3 kill criteria gave you the permission to do that — most
            PMs don't because they never wrote them down.
          </>
        ),
      });
    }
  }

  if (checks.length === 0) {
    return (
      <div
        style={{
          fontFamily: T.fontSerif,
          fontSize: 13,
          color: T.inkLight,
          fontStyle: "italic",
        }}
      >
        Nothing to flag — but re-read your commitments anyway. Do they agree
        with each other?
      </div>
    );
  }

  return (
    <>
      {checks.map((c, i) => (
        <div
          key={i}
          style={{
            marginBottom: i < checks.length - 1 ? 14 : 0,
            paddingBottom: i < checks.length - 1 ? 14 : 0,
            borderBottom:
              i < checks.length - 1 ? `0.5px solid ${T.paperRule}` : "none",
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: DRILL_ACCENT,
              marginBottom: 6,
            }}
          >
            {c.label}
          </div>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              color: T.ink,
              lineHeight: 1.7,
            }}
          >
            {c.body}
          </div>
        </div>
      ))}
    </>
  );
}
