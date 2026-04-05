import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out at the end (last 60 frames = 1s)
  const exitOpacity = interpolate(frame, [840, 900], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paper,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ opacity: exitOpacity }}>
        <div style={{ textAlign: "center" }}>
          <FadeIn delay={30} durationFrames={40}>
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
          <FadeIn delay={90} durationFrames={50}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 52,
                fontWeight: 500,
                color: T.ink,
                lineHeight: 1.3,
              }}
            >
              Product Management
              <br />
              Foundations
            </div>
          </FadeIn>
          <FadeIn delay={160} durationFrames={40}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 22,
                color: T.inkMuted,
                marginTop: 20,
              }}
            >
              A self-paced syllabus, tailored to your role
            </div>
          </FadeIn>
        </div>
      </div>
    </AbsoluteFill>
  );
};
