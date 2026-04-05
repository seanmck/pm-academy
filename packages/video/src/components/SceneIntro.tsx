import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";

interface SceneIntroProps {
  label: string;
  tagline: string;
  durationFrames?: number;
}

export const SceneIntro: React.FC<SceneIntroProps> = ({
  label,
  tagline,
  durationFrames = 120,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationFrames - 30, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(frame, [0, 30], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame >= durationFrames) return null;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 13,
            letterSpacing: 2.5,
            textTransform: "uppercase" as const,
            color: T.inkMuted,
            marginBottom: 14,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 32,
            fontWeight: 500,
            color: T.ink,
            lineHeight: 1.4,
          }}
        >
          {tagline}
        </div>
      </div>
    </AbsoluteFill>
  );
};
