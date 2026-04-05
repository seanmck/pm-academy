import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { SceneIntro } from "../components/SceneIntro";

const COACH_RESPONSE =
  "Great example. Let's sharpen the trade-off:\n\n" +
  "• Business: Inline suggestions keep developers in flow → higher daily usage → stronger retention for the subscription model.\n" +
  "• Technology: Inline completion requires low-latency inference and careful context windowing — harder to build than a chat panel.\n" +
  "• UX: Feels invisible when it works, but bad suggestions break trust fast.\n\n" +
  "The PM chose the harder UX surface because it drives the metric that matters. What would you measure to validate that bet?";

export const AiCoach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Panel slides in from right
  const slideIn = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1 },
  });
  const panelX = interpolate(slideIn, [0, 1], [420, 0]);

  // Welcome message appears
  const welcomeOpacity = interpolate(frame, [120, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typing indicator (pulses between frame 100–200)
  const showTypingDots = frame >= 190 && frame < 290;

  // User message appears at frame 200
  const userMsgOpacity = interpolate(frame, [290, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Second typing indicator (frame 260–340)
  const showTypingDots2 = frame >= 350 && frame < 430;

  // Coach response fades in at frame 340
  const coachResponseOpacity = interpolate(frame, [430, 460], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const exitOpacity = interpolate(frame, [960, 1020], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing dots animation
  const dotPhase = (frame % 40) / 40;
  const dot1Opacity = dotPhase < 0.33 ? 1 : 0.3;
  const dot2Opacity = dotPhase >= 0.33 && dotPhase < 0.66 ? 1 : 0.3;
  const dot3Opacity = dotPhase >= 0.66 ? 1 : 0.3;

  const TypingIndicator = () => (
    <div
      style={{
        fontFamily: T.fontSerif,
        fontStyle: "italic",
        color: T.inkMuted,
        fontSize: 16,
        marginBottom: 12,
      }}
    >
      <span style={{ opacity: dot1Opacity }}>.</span>
      <span style={{ opacity: dot2Opacity }}>.</span>
      <span style={{ opacity: dot3Opacity }}>.</span>
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paperAlt,
      }}
    >
      <div style={{ opacity: exitOpacity, position: "absolute", inset: 0 }}>
      {/* Background context: blurred lesson hint */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 120,
          width: 500,
          opacity: 0.3,
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 12,
            letterSpacing: 1.5,
            color: T.inkMuted,
            textTransform: "uppercase" as const,
            marginBottom: 8,
          }}
        >
          MODULE I · SECTION i
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 28,
            fontWeight: 500,
            color: T.ink,
          }}
        >
          What is Product Management?
        </div>
      </div>

      {/* Coach panel */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 460,
          height: 560,
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderTopLeftRadius: 16,
          boxShadow: "-4px -4px 20px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          transform: `translateX(${panelX}px)`,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `0.5px solid ${T.paperRule}`,
          }}
        >
          <span
            style={{
              fontFamily: T.fontSerif,
              fontSize: 17,
              color: T.accent,
            }}
          >
            Tutor
          </span>
          <span style={{ color: T.inkMuted, fontSize: 24, lineHeight: 1 }}>
            ×
          </span>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, padding: "18px 18px 10px", overflowY: "hidden" as const }}>
          {/* Welcome message */}
          <div style={{ opacity: welcomeOpacity, marginBottom: 14 }}>
            <div
              style={{
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
                marginBottom: 12,
              }}
            >
              Here's your exercise:
            </div>
            <div
              style={{
                borderLeft: `2px solid ${T.accent}`,
                paddingLeft: 14,
                color: T.inkLight,
                fontSize: 14,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                marginBottom: 12,
              }}
            >
              Think about a product you use daily. Identify one decision the PM
              likely made at the intersection of business, technology, and UX.
            </div>
            <div
              style={{
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
              }}
            >
              Take your time, then share your answer — I'll help you sharpen it.
            </div>
          </div>

          {/* First typing indicator */}
          {showTypingDots && <TypingIndicator />}

          {/* User message */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 14,
              opacity: userMsgOpacity,
            }}
          >
            <div
              style={{
                background: T.paperAlt,
                border: `0.5px solid ${T.paperRule}`,
                borderRadius: 8,
                color: T.ink,
                padding: "12px 16px",
                maxWidth: "80%",
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
              }}
            >
              I use GitHub Copilot daily. The PM decided to ship it as an inline suggestion instead of a chat-first UI — that's UX over engineering simplicity, but it drives retention which is the business case.
            </div>
          </div>

          {/* Second typing indicator */}
          {showTypingDots2 && <TypingIndicator />}

          {/* Coach response */}
          <div style={{ opacity: coachResponseOpacity }}>
            <div
              style={{ height: 0.5, background: T.paperRule, marginBottom: 14 }}
            />
            <div
              style={{
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
                whiteSpace: "pre-wrap" as const,
              }}
            >
              {COACH_RESPONSE}
            </div>
          </div>
        </div>

        {/* Input */}
        <div
          style={{
            padding: "14px 18px",
            borderTop: `0.5px solid ${T.paperRule}`,
            display: "flex",
            gap: 8,
          }}
        >
          <div
            style={{
              flex: 1,
              background: T.paper,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: "12px 16px",
              color: T.inkMuted,
              fontSize: 15,
              fontFamily: T.fontSerif,
            }}
          >
            Write to your tutor...
          </div>
          <div
            style={{
              color: T.inkMuted,
              fontSize: 20,
              fontFamily: T.fontSerif,
              padding: "12px",
              opacity: 0.5,
            }}
          >
            →
          </div>
        </div>
      </div>
      </div>
      <SceneIntro label="AI Tutor" tagline="A personal coach for every lesson." />
    </AbsoluteFill>
  );
};
