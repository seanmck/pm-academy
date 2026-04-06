import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out the main content
  const contentOpacity = interpolate(frame, [500, 560], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // URL card fades in after content fades out
  const urlOpacity = interpolate(frame, [600, 660], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final fade to black
  const fadeToBlack = interpolate(frame, [1020, 1140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: T.paper }}>
      {/* Main closing content */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: contentOpacity,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <FadeIn delay={30} durationFrames={50}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 14,
                letterSpacing: 3,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 24,
              }}
            >
              Azure Cloud Native PM Academy
            </div>
          </FadeIn>

          <FadeIn delay={80} durationFrames={50}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 48,
                fontWeight: 500,
                color: T.ink,
                lineHeight: 1.3,
                marginBottom: 32,
              }}
            >
              Learn PM foundations,
              <br />
              tailored to your world
            </div>
          </FadeIn>

          <FadeIn delay={180} durationFrames={40}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 20,
                color: T.inkMuted,
                display: "flex",
                gap: 20,
                justifyContent: "center",
              }}
            >
              <span>5 Modules</span>
              <span>·</span>
              <span>15 Lessons</span>
              <span>·</span>
              <span>AI-Personalized</span>
            </div>
          </FadeIn>

          <FadeIn delay={260} durationFrames={40}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 16,
                color: T.inkMuted,
                marginTop: 40,
              }}
            >
              Interactive coaching · Domain-specific content · Self-paced
            </div>
          </FadeIn>
        </div>
      </AbsoluteFill>

      {/* URL end card */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: urlOpacity,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 36,
              fontWeight: 500,
              color: T.ink,
              letterSpacing: 0.5,
            }}
          >
            pm-academy.seanmck.dev
          </div>
        </div>
      </AbsoluteFill>

      {/* Fade to black overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: "black",
          opacity: fadeToBlack,
        }}
      />
    </AbsoluteFill>
  );
};
