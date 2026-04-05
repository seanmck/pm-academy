import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  durationFrames?: number;
  driftY?: number;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  durationFrames = 30,
  driftY = 10,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(
    frame,
    [delay, delay + durationFrames],
    [driftY, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)` }}>
      {children}
    </div>
  );
};
