import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COURSE_DATA } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { AnimatedBar } from "../components/AnimatedBar";
import { SceneIntro } from "../components/SceneIntro";

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];

export const Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Personalizing counter ticks up
  const personalizingCount = Math.min(
    15,
    Math.floor(
      interpolate(frame, [220, 520], [0, 15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );

  // Fade out
  const exitOpacity = interpolate(frame, [600, 660], [1, 0], {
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
          maxWidth: 720,
          width: "100%",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "48px 40px 48px 100px",
          position: "relative",
          opacity: exitOpacity,
        }}
      >
        {/* Margin line */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 0,
            bottom: 0,
            width: 1.5,
            background: T.marginLine,
            opacity: 0.6,
          }}
        />

        {/* Header */}
        <FadeIn delay={155} durationFrames={30}>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 14,
                letterSpacing: 2,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 8,
              }}
            >
              AZURE CLOUD NATIVE PM ACADEMY
            </div>
            <h1
              style={{
                fontFamily: T.fontSerif,
                fontSize: 32,
                fontWeight: 500,
                color: T.ink,
                margin: "0 0 6px",
              }}
            >
              Product Management Foundations
            </h1>
          </div>
        </FadeIn>

        {/* Domain card */}
        <FadeIn delay={185} durationFrames={30}>
          <div
            style={{
              background: T.paperAlt,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 12,
                letterSpacing: 1.5,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 4,
              }}
            >
              TAILORED FOR
            </div>
            <div style={{ fontFamily: T.fontSerif, fontSize: 16, color: T.inkLight }}>
              Azure Kubernetes Service PM — developer experience
            </div>
          </div>
        </FadeIn>

        {/* Personalizing counter */}
        <FadeIn delay={215} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 15,
              fontStyle: "italic",
              color: T.inkMuted,
              marginBottom: 8,
            }}
          >
            Tailoring your syllabus — {personalizingCount} of 15 sections
            prepared
          </div>
        </FadeIn>

        {/* Progress bar */}
        <FadeIn delay={235} durationFrames={20}>
          <div style={{ marginBottom: 32 }}>
            <AnimatedBar
              targetPercent={60}
              startFrame={245}
              durationFrames={200}
              height={4}
              fillColor={T.accentWarm}
              trackColor={T.paperRule}
              borderRadius={2}
            />
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 13,
                fontStyle: "italic",
                color: T.inkMuted,
                marginTop: 8,
              }}
            >
              9 of 15 sections reviewed
            </div>
          </div>
        </FadeIn>

        {/* Module list */}
        {COURSE_DATA.map((mod, i) => {
          const slideIn = spring({
            frame: Math.max(0, frame - (250 + i * 55)),
            fps,
            config: { damping: 20, stiffness: 120, mass: 0.8 },
          });
          const translateY = interpolate(slideIn, [0, 1], [30, 0]);
          const opacity = interpolate(slideIn, [0, 1], [0, 1]);

          return (
            <div key={mod.id} style={{ opacity, transform: `translateY(${translateY}px)` }}>
              {i > 0 && (
                <div style={{ height: 0.5, background: T.paperRule }} />
              )}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 0",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: T.fontSerif,
                    fontSize: 22,
                    fontWeight: 500,
                    textAlign: "right" as const,
                    width: 28,
                    color: MODULE_COLORS[i],
                    opacity: 0.45,
                  }}
                >
                  {mod.id}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 11,
                      letterSpacing: 1.5,
                      color: T.inkMuted,
                      textTransform: "uppercase" as const,
                      marginBottom: 4,
                    }}
                  >
                    MODULE {MODULE_WORDS[i]}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 22,
                      fontWeight: 500,
                      color: T.ink,
                    }}
                  >
                    {mod.title}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 14,
                    fontStyle: "italic",
                    color: T.inkMuted,
                    whiteSpace: "nowrap" as const,
                    marginLeft: 16,
                  }}
                >
                  {i < 3 ? `${3 - i} of 3 reviewed` : "not yet started"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <SceneIntro label="Your Dashboard" tagline="Track progress across every module." />
    </AbsoluteFill>
  );
};
