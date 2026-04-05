import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface AnimatedBarProps {
  targetPercent: number;
  startFrame?: number;
  durationFrames?: number;
  height?: number;
  fillColor: string;
  trackColor: string;
  borderRadius?: number;
}

export const AnimatedBar: React.FC<AnimatedBarProps> = ({
  targetPercent,
  startFrame = 0,
  durationFrames = 90,
  height = 6,
  fillColor,
  trackColor,
  borderRadius = 3,
}) => {
  const frame = useCurrentFrame();
  const width = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, targetPercent],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width: "100%",
        height,
        background: trackColor,
        borderRadius,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          background: fillColor,
          borderRadius,
        }}
      />
    </div>
  );
};
