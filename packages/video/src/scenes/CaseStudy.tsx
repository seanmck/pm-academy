import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { SceneIntro } from "../components/SceneIntro";

const STAKEHOLDERS = [
  { name: "Jordan", role: "Head of Sales", position: 'Wants the AI feature — says deals are stalling', color: "#C4816E" },
  { name: "Priya", role: "Head of CS", position: "Says the real problem is reliability — 3 outages this month", color: "#7B7F8E" },
  { name: "Kai", role: "Lead Designer", position: "Has been pushing for a core UX overhaul for 6 months", color: "#8DAF96" },
  { name: "Marcus", role: "Head of Eng", position: "Can only commit to one initiative this quarter", color: "#C4A860" },
];

const METRICS = [
  { label: "MAU", value: "↓ 18%", sub: "past 90 days" },
  { label: "NPS", value: "28", sub: "down from 42" },
  { label: "At risk", value: "$400K", sub: "ARR evaluating competitors" },
];

export const CaseStudy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade out
  const exitOpacity = interpolate(frame, [960, 1020], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paperAlt,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: 780,
          width: "100%",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "40px 44px 40px 104px",
          position: "relative",
          opacity: exitOpacity,
        }}
      >
        {/* Margin line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 72,
            width: 1,
            background: T.marginLine,
          }}
        />

        {/* Badge */}
        <FadeIn delay={100} durationFrames={20}>
          <div
            style={{
              display: "inline-block",
              fontFamily: T.fontSans,
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: "uppercase" as const,
              color: T.accentWarm,
              border: `1px solid ${T.accentWarm}`,
              borderRadius: 4,
              padding: "4px 10px",
              marginBottom: 20,
            }}
          >
            Interactive Case Study
          </div>
        </FadeIn>

        {/* Title */}
        <FadeIn delay={120} durationFrames={30}>
          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 30,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 8px",
            }}
          >
            The Engagement Crisis
          </h1>
          <p
            style={{
              fontFamily: T.fontSerif,
              fontStyle: "italic",
              fontSize: 16,
              color: T.inkMuted,
              margin: "0 0 24px",
            }}
          >
            You are the PM for Flowboard, a B2B project management tool with
            1,200 customers and $8M ARR.
          </p>
        </FadeIn>

        {/* Metrics row */}
        <FadeIn delay={170} durationFrames={30}>
          <div
            style={{
              display: "flex",
              gap: 16,
              marginBottom: 28,
            }}
          >
            {METRICS.map((m, i) => {
              const metricSpring = spring({
                frame: Math.max(0, frame - (190 + i * 30)),
                fps,
                config: { damping: 15, stiffness: 120, mass: 0.6 },
              });
              const scale = interpolate(metricSpring, [0, 1], [0.9, 1]);
              const opacity = interpolate(metricSpring, [0, 1], [0, 1]);

              return (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    background: T.paperAlt,
                    border: `0.5px solid ${T.paperRule}`,
                    borderRadius: 8,
                    padding: "14px 16px",
                    textAlign: "center" as const,
                    transform: `scale(${scale})`,
                    opacity,
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 11,
                      letterSpacing: 1,
                      color: T.inkMuted,
                      textTransform: "uppercase" as const,
                      marginBottom: 6,
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 26,
                      fontWeight: 600,
                      color: "#C4816E",
                      marginBottom: 2,
                    }}
                  >
                    {m.value}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      fontStyle: "italic",
                      color: T.inkMuted,
                    }}
                  >
                    {m.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Stakeholder cards */}
        {STAKEHOLDERS.map((s, i) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - (310 + i * 60)),
            fps,
            config: { damping: 18, stiffness: 100, mass: 0.7 },
          });
          const translateX = interpolate(cardSpring, [0, 1], [40, 0]);
          const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

          return (
            <div
              key={s.name}
              style={{
                opacity,
                transform: `translateX(${translateX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 0",
                borderTop: i > 0 ? `0.5px solid ${T.paperRule}` : "none",
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: s.color,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginBottom: 2 }}>
                  <span
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 16,
                      fontWeight: 600,
                      color: T.ink,
                    }}
                  >
                    {s.name}
                  </span>
                  <span
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 12,
                      color: T.inkMuted,
                    }}
                  >
                    {s.role}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    fontSize: 14,
                    color: T.inkLight,
                    lineHeight: 1.5,
                  }}
                >
                  {s.position}
                </div>
              </div>
            </div>
          );
        })}

        {/* Prompt */}
        <FadeIn delay={580} durationFrames={40}>
          <div
            style={{
              marginTop: 20,
              borderTop: `0.5px solid ${T.paperRule}`,
              paddingTop: 18,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 17,
                fontWeight: 500,
                color: T.accentDark,
              }}
            >
              What's your first move? →
            </div>
          </div>
        </FadeIn>
      </div>
      <SceneIntro label="Case Studies" tagline="Practice decisions in realistic scenarios." />
    </AbsoluteFill>
  );
};
