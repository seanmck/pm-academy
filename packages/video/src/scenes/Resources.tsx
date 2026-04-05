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

const CURATED_VIDEOS = [
  { title: "What Do Product Managers Do?", source: "Product School", color: MODULE_COLORS[0] },
  { title: "How to Talk to Users", source: "Y Combinator", color: MODULE_COLORS[1] },
  { title: "Prioritization for Product Managers", source: "Dan Olsen", color: MODULE_COLORS[2] },
  { title: "Outcomes Over Outputs", source: "Josh Seiden", color: MODULE_COLORS[3] },
  { title: "Good vs Bad Product Strategy", source: "Shreyas Doshi", color: MODULE_COLORS[4] },
];

const COMING_SOON = [
  { icon: "📖", label: "Recommended books per module" },
  { icon: "📝", label: "Curated blog posts & essays" },
  { icon: "🎙️", label: "Podcast episodes from PM leaders" },
];

export const Resources: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade out
  const exitOpacity = interpolate(frame, [900, 960], [1, 0], {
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

        {/* Header */}
        <FadeIn delay={100} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 12,
              letterSpacing: 1.5,
              textTransform: "uppercase" as const,
              color: T.inkMuted,
              marginBottom: 8,
            }}
          >
            Curated for each lesson
          </div>
          <h2
            style={{
              fontFamily: T.fontSerif,
              fontSize: 28,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 24px",
            }}
          >
            Videos & Resources
          </h2>
        </FadeIn>

        {/* Video list */}
        {CURATED_VIDEOS.map((v, i) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - (180 + i * 50)),
            fps,
            config: { damping: 18, stiffness: 100, mass: 0.7 },
          });
          const translateX = interpolate(cardSpring, [0, 1], [30, 0]);
          const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

          return (
            <div
              key={v.title}
              style={{
                opacity,
                transform: `translateX(${translateX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "10px 0",
                borderTop: i > 0 ? `0.5px solid ${T.paperRule}` : "none",
              }}
            >
              {/* Play icon */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: v.color,
                  opacity: 0.15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 0,
                    height: 0,
                    borderLeft: `10px solid ${v.color}`,
                    borderTop: "6px solid transparent",
                    borderBottom: "6px solid transparent",
                    marginLeft: 2,
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 16,
                    fontWeight: 500,
                    color: T.ink,
                    marginBottom: 2,
                  }}
                >
                  {v.title}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 13,
                    fontStyle: "italic",
                    color: T.inkMuted,
                  }}
                >
                  {v.source}
                </div>
              </div>
            </div>
          );
        })}

        {/* Coming soon section */}
        <FadeIn delay={520} durationFrames={40}>
          <div
            style={{
              marginTop: 24,
              borderTop: `0.5px solid ${T.paperRule}`,
              paddingTop: 20,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 11,
                letterSpacing: 1.5,
                textTransform: "uppercase" as const,
                color: T.inkMuted,
                marginBottom: 14,
              }}
            >
              Coming soon
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              {COMING_SOON.map((item) => (
                <div
                  key={item.label}
                  style={{
                    flex: 1,
                    background: T.paperAlt,
                    border: `0.5px solid ${T.paperRule}`,
                    borderRadius: 8,
                    padding: "12px 14px",
                    textAlign: "center" as const,
                  }}
                >
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{item.icon}</div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      color: T.inkLight,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      <SceneIntro label="Curated Resources" tagline="Videos, books, and blogs for every topic." />
    </AbsoluteFill>
  );
};
