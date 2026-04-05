import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();

  // Final fade to black
  const fadeToBlack = interpolate(frame, [1080, 1140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: T.paper }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <FadeIn delay={30} durationFrames={50}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 18,
                letterSpacing: 3,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 24,
              }}
            >
              PM Academy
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
