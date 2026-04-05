import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COURSE_DATA } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { SceneIntro } from "../components/SceneIntro";

export const SplashPage: React.FC = () => {
  const frame = useCurrentFrame();

  // Margin line draws down over the first 300 frames
  const lineHeight = interpolate(frame, [120, 420], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out last 60 frames
  const exitOpacity = interpolate(frame, [420, 480], [1, 0], {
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
          position: "relative",
          paddingLeft: 80,
          opacity: exitOpacity,
        }}
      >
        {/* Margin line */}
        <div
          style={{
            position: "absolute",
            left: 52,
            top: 0,
            width: 1.5,
            height: `${lineHeight}%`,
            background: T.marginLine,
            opacity: 0.6,
          }}
        />

        {/* Syllabus header */}
        <FadeIn delay={100} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 14,
              letterSpacing: 2,
              color: T.inkMuted,
              textTransform: "uppercase" as const,
              marginBottom: 36,
            }}
          >
            Syllabus overview
          </div>
        </FadeIn>

        {/* Module entries */}
        {COURSE_DATA.map((mod, i) => (
          <FadeIn key={mod.id} delay={150 + i * 50} durationFrames={40}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                position: "relative",
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: -44,
                  fontFamily: T.fontSerif,
                  fontSize: 24,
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
                    fontFamily: T.fontSerif,
                    fontSize: 22,
                    fontWeight: 500,
                    color: T.ink,
                    marginBottom: 4,
                  }}
                >
                  {mod.title}
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontStyle: "italic",
                    fontSize: 16,
                    color: T.inkMuted,
                  }}
                >
                  {mod.description}
                </div>
              </div>
            </div>
            {i < COURSE_DATA.length - 1 && (
              <div
                style={{
                  height: 0.5,
                  background: T.paperRule,
                  marginBottom: 28,
                }}
              />
            )}
          </FadeIn>
        ))}
      </div>
      <SceneIntro label="The Syllabus" tagline="Five modules. One clear path." />
    </AbsoluteFill>
  );
};
