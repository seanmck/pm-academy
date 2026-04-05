import React from "react";
import { useCurrentFrame } from "remotion";

interface TypeWriterProps {
  text: string;
  startFrame?: number;
  msPerChar?: number;
  fps?: number;
  style?: React.CSSProperties;
}

export const TypeWriter: React.FC<TypeWriterProps> = ({
  text,
  startFrame = 0,
  msPerChar = 40,
  fps = 60,
  style,
}) => {
  const frame = useCurrentFrame();
  const framesPerChar = Math.max(1, Math.round((msPerChar / 1000) * fps));
  const elapsed = Math.max(0, frame - startFrame);
  const charsVisible = Math.min(text.length, Math.floor(elapsed / framesPerChar));

  return (
    <span style={style}>
      {text.slice(0, charsVisible)}
      {charsVisible < text.length && charsVisible > 0 && (
        <span style={{ opacity: 0.6 }}>|</span>
      )}
    </span>
  );
};
