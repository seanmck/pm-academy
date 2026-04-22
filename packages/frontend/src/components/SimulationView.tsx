import React, { useState, useRef, useEffect } from "react";
import type {
  CaseStudyScenario,
  SimulationMessage,
} from "@pm-academy/shared";
import {
  sendSimulationMessage,
  saveCaseStudyProgress,
} from "../services/api";
import { T } from "../theme";
import { trackEvent } from "../analytics/posthog";

interface SimulationViewProps {
  scenario: CaseStudyScenario;
  onComplete: (competencies: string[]) => void;
  onBack: () => void;
}

type Phase = "setup" | "simulation" | "complete";

const TIER_COLORS: Record<string, string> = {
  foundations: "#C4816E",
  intermediate: "#8DAF96",
  advanced: "#8295AD",
  "bias-drills": "#9A7B5C",
};

export default function SimulationView({
  scenario,
  onComplete,
  onBack,
}: SimulationViewProps) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [messages, setMessages] = useState<SimulationMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const [debriefContent, setDebriefContent] = useState("");
  const [competencies, setCompetencies] = useState<string[]>([]);
  const [briefingCollapsed, setBriefingCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const tierColor = TIER_COLORS[scenario.tierId] || T.accentDark;

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleBeginSimulation = async () => {
    trackEvent("simulation_started", {
      scenarioId: scenario.id,
      tierId: scenario.tierId,
    });
    setPhase("simulation");
    setLoading(true);

    try {
      // Send initial message to start the simulation
      const initMessages: SimulationMessage[] = [
        {
          role: "user",
          content:
            "I'm ready to begin the simulation. Please set the scene and present me with the first decision point.",
        },
      ];
      const response = await sendSimulationMessage(
        scenario.id,
        initMessages,
      );
      setMessages([
        ...initMessages,
        { role: "assistant", content: response.content },
      ]);
      setTurnCount(1);
    } catch {
      setMessages([
        {
          role: "assistant",
          content:
            "Sorry, there was an error starting the simulation. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: SimulationMessage[] = [
      ...messages,
      { role: "user", content: text },
    ];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await sendSimulationMessage(
        scenario.id,
        newMessages,
      );
      const updatedMessages: SimulationMessage[] = [
        ...newMessages,
        { role: "assistant", content: response.content },
      ];
      setMessages(updatedMessages);
      setTurnCount((t) => t + 1);

      if (response.isDebrief) {
        // Parse and display debrief
        const fullText = response.content;
        const debriefIdx = fullText.indexOf("---DEBRIEF---");
        const simulationPart =
          debriefIdx >= 0 ? fullText.slice(0, debriefIdx).trim() : "";
        const debriefPart =
          debriefIdx >= 0 ? fullText.slice(debriefIdx + 13).trim() : "";

        // Clean up competencies section from debrief display
        const compIdx = debriefPart.indexOf("---COMPETENCIES---");
        const cleanDebrief =
          compIdx >= 0 ? debriefPart.slice(0, compIdx).trim() : debriefPart;

        setDebriefContent(cleanDebrief);
        setCompetencies(response.competencies || []);

        // Replace the last message with just the simulation part if there's a debrief
        if (simulationPart) {
          updatedMessages[updatedMessages.length - 1] = {
            role: "assistant",
            content: simulationPart,
          };
          setMessages(updatedMessages);
        }

        // Save progress
        await saveCaseStudyProgress(
          scenario.id,
          scenario.tierId,
          response.competencies || [],
        );
        trackEvent("simulation_completed", {
          scenarioId: scenario.id,
          tierId: scenario.tierId,
          competencies: response.competencies || [],
          competencyCount: (response.competencies || []).length,
          turns: turnCount + 1,
        });
        setPhase("complete");
        onComplete(response.competencies || []);
      }
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Sorry, there was an error processing your response. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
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
            {scenario.title}
          </h1>

          {/* Metadata badges */}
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
              5-7 decisions
            </span>
          </div>

          {/* Briefing */}
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 14,
              color: T.inkLight,
              lineHeight: 1.7,
              marginBottom: 28,
              whiteSpace: "pre-line",
            }}
          >
            {scenario.briefing}
          </div>

          {/* Competency tags */}
          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 8,
              }}
            >
              Competencies tested
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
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
          </div>

          {/* How this works */}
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
                textTransform: "uppercase" as const,
                marginBottom: 10,
              }}
            >
              How this works
            </div>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 13,
                color: T.inkLight,
                lineHeight: 1.6,
              }}
            >
              This is an interactive simulation, not a quiz. You will make
              decisions and the scenario will evolve with realistic
              consequences. There are no right answers — your reasoning process
              matters. After 5-7 decisions, you will receive a coaching
              debrief.
            </div>
          </div>

          <button
            onClick={handleBeginSimulation}
            style={{
              fontFamily: T.fontSans,
              fontSize: 14,
              fontWeight: 500,
              color: T.paper,
              background: tierColor,
              border: "none",
              borderRadius: 6,
              padding: "12px 28px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Begin Simulation →
          </button>
        </div>
      </div>
    );
  }

  // --- SIMULATION & COMPLETE PHASES ---
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#13132a",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            onClick={phase === "complete" ? onBack : undefined}
            style={{
              fontFamily: T.fontSans,
              fontSize: 10,
              letterSpacing: 1.5,
              color: tierColor,
              textTransform: "uppercase" as const,
              cursor: phase === "complete" ? "pointer" : "default",
            }}
          >
            CASE STUDY
          </span>
          <span
            style={{
              fontFamily: T.fontSerif,
              fontSize: 16,
              fontWeight: 500,
              color: "#E8E4DF",
            }}
          >
            {scenario.title}
          </span>
        </div>
        {phase === "simulation" && (
          <span
            style={{
              fontFamily: T.fontSans,
              fontSize: 11,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            Turn {turnCount}
          </span>
        )}
      </div>

      {/* Chat area */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          {/* Collapsible briefing card */}
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "0.5px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              padding: briefingCollapsed ? "12px 16px" : "16px 20px",
              marginBottom: 24,
              cursor: "pointer",
            }}
            onClick={() => setBriefingCollapsed(!briefingCollapsed)}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                letterSpacing: 1,
                color: "rgba(255,255,255,0.35)",
                textTransform: "uppercase" as const,
              }}
            >
              Scenario Briefing {briefingCollapsed ? "▸" : "▾"}
            </div>
            {!briefingCollapsed && (
              <div
                style={{
                  fontFamily: T.fontSerif,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.6,
                  marginTop: 8,
                  whiteSpace: "pre-line",
                }}
              >
                {scenario.briefing}
              </div>
            )}
          </div>

          {/* Messages */}
          {messages.map((msg, i) => {
            // Skip the initial "I'm ready" message
            if (i === 0 && msg.role === "user") return null;

            if (msg.role === "user") {
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      background: "rgba(196, 129, 110, 0.2)",
                      border: "0.5px solid rgba(196, 129, 110, 0.3)",
                      borderRadius: 12,
                      borderBottomRightRadius: 4,
                      padding: "12px 16px",
                      maxWidth: "85%",
                      fontFamily: T.fontSerif,
                      fontSize: 14,
                      color: "#E8E4DF",
                      lineHeight: 1.6,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            }

            return (
              <div key={i} style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 9,
                    letterSpacing: 1,
                    color: "rgba(255,255,255,0.3)",
                    textTransform: "uppercase" as const,
                    marginBottom: 6,
                  }}
                >
                  SIMULATION
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    borderBottomLeftRadius: 4,
                    padding: "16px 20px",
                    fontFamily: T.fontSerif,
                    fontSize: 14,
                    color: "#E8E4DF",
                    lineHeight: 1.7,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            );
          })}

          {/* Loading indicator */}
          {loading && (
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 9,
                  letterSpacing: 1,
                  color: "rgba(255,255,255,0.3)",
                  textTransform: "uppercase" as const,
                  marginBottom: 6,
                }}
              >
                SIMULATION
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "0.5px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  padding: "16px 20px",
                  fontFamily: T.fontSerif,
                  fontSize: 13,
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                The simulation is processing your decision...
              </div>
            </div>
          )}

          {/* Debrief section */}
          {phase === "complete" && debriefContent && (
            <div style={{ marginTop: 8 }}>
              <div
                style={{
                  background: "rgba(122, 154, 110, 0.1)",
                  border: "0.5px solid rgba(122, 154, 110, 0.25)",
                  borderRadius: 12,
                  padding: "24px 24px",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 10,
                    letterSpacing: 1.5,
                    color: T.success,
                    textTransform: "uppercase" as const,
                    marginBottom: 16,
                  }}
                >
                  COACHING DEBRIEF
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 14,
                    color: "#E8E4DF",
                    lineHeight: 1.7,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {debriefContent}
                </div>
              </div>

              {/* Competency tags */}
              {competencies.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 10,
                      letterSpacing: 1,
                      color: "rgba(255,255,255,0.35)",
                      textTransform: "uppercase" as const,
                      marginBottom: 10,
                    }}
                  >
                    Competencies demonstrated
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {competencies.map((comp) => (
                      <span
                        key={comp}
                        style={{
                          fontFamily: T.fontSans,
                          fontSize: 11,
                          color: T.success,
                          background: "rgba(122, 154, 110, 0.12)",
                          border: "0.5px solid rgba(122, 154, 110, 0.25)",
                          borderRadius: 14,
                          padding: "5px 14px",
                        }}
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Post-completion actions */}
              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={onBack}
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    fontWeight: 500,
                    color: T.paper,
                    background: tierColor,
                    border: "none",
                    borderRadius: 6,
                    padding: "10px 20px",
                    cursor: "pointer",
                  }}
                >
                  Try Another Scenario
                </button>
                <button
                  onClick={() => {
                    // Navigate all the way back to dashboard
                    onBack();
                    // The parent will handle the navigation
                  }}
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.6)",
                    background: "rgba(255,255,255,0.08)",
                    border: "0.5px solid rgba(255,255,255,0.15)",
                    borderRadius: 6,
                    padding: "10px 20px",
                    cursor: "pointer",
                  }}
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input area - only during simulation */}
      {phase === "simulation" && !loading && (
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "16px 24px",
          }}
        >
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your decision or action..."
                rows={2}
                style={{
                  flex: 1,
                  fontFamily: T.fontSerif,
                  fontSize: 14,
                  color: "#E8E4DF",
                  background: "rgba(255,255,255,0.06)",
                  border: "0.5px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                  padding: "12px 16px",
                  resize: "vertical",
                  outline: "none",
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 500,
                  color: input.trim() ? T.paper : "rgba(255,255,255,0.3)",
                  background: input.trim()
                    ? tierColor
                    : "rgba(255,255,255,0.08)",
                  border: "none",
                  borderRadius: 6,
                  padding: "12px 20px",
                  cursor: input.trim() ? "pointer" : "default",
                  whiteSpace: "nowrap",
                }}
              >
                Send
              </button>
            </div>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 10,
                color: "rgba(255,255,255,0.25)",
                marginTop: 6,
                textAlign: "center",
              }}
            >
              Shift+Enter for new line · Enter to send
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
