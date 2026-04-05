import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { T, MODULE_COLORS, DIAGRAM_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { SceneIntro } from "../components/SceneIntro";

export const LessonDeepDive: React.FC = () => {
  const frame = useCurrentFrame();

  const diagramColor = DIAGRAM_COLORS[0]; // Module 1: #E07A5F
  const circumference = 2 * Math.PI * 110; // r=110

  // Each circle draws over 120 frames, staggered
  const circle1Offset = interpolate(frame, [210, 330], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circle2Offset = interpolate(frame, [270, 390], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circle3Offset = interpolate(frame, [330, 450], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Labels fade in after circles
  const labelsOpacity = interpolate(frame, [450, 490], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "PM" center text
  const pmOpacity = interpolate(frame, [510, 550], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Content card below diagram
  const contentOpacity = interpolate(frame, [590, 630], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const exitOpacity = interpolate(frame, [1260, 1320], [1, 0], {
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
          padding: "40px 40px 40px 100px",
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

        {/* Breadcrumb */}
        <FadeIn delay={100} durationFrames={20}>
          <div
            style={{
              color: T.accentDark,
              fontFamily: T.fontSerif,
              fontSize: 16,
              marginBottom: 32,
            }}
          >
            ← Module 1: The PM Role
          </div>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={120} durationFrames={30}>
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase" as const,
                color: MODULE_COLORS[0],
                marginBottom: 8,
              }}
            >
              MODULE I · SECTION i
            </div>
            <h1
              style={{
                fontFamily: T.fontSerif,
                fontSize: 30,
                fontWeight: 500,
                color: T.ink,
                margin: "0 0 12px",
              }}
            >
              What is Product Management?
            </h1>
            <div style={{ display: "flex", gap: 16 }}>
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  color: T.success,
                  fontSize: 15,
                }}
              >
                reviewed ✓
              </span>
              <span
                style={{
                  fontFamily: T.fontSerif,
                  fontStyle: "italic",
                  color: T.accentWarm,
                  fontSize: 15,
                }}
              >
                tailored
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Animated Venn Diagram */}
        <FadeIn delay={170} durationFrames={30}>
          <div
            style={{
              borderRadius: 8,
              overflow: "hidden",
              border: `0.5px solid ${T.paperRule}`,
              marginBottom: 28,
            }}
          >
            <svg
              width="100%"
              viewBox="0 0 500 400"
              style={{
                background: "#13132a",
                borderRadius: 14,
                display: "block",
              }}
            >
              <circle
                cx="210"
                cy="180"
                r="110"
                fill="none"
                stroke={diagramColor}
                strokeWidth="2"
                opacity="0.6"
                strokeDasharray={circumference}
                strokeDashoffset={circle1Offset}
              />
              <circle
                cx="290"
                cy="180"
                r="110"
                fill="none"
                stroke={diagramColor}
                strokeWidth="2"
                opacity="0.6"
                strokeDasharray={circumference}
                strokeDashoffset={circle2Offset}
              />
              <circle
                cx="250"
                cy="260"
                r="110"
                fill="none"
                stroke={diagramColor}
                strokeWidth="2"
                opacity="0.6"
                strokeDasharray={circumference}
                strokeDashoffset={circle3Offset}
              />
              <text
                x="160"
                y="140"
                fill={diagramColor}
                fontSize="14"
                fontFamily={T.fontSans}
                fontWeight="600"
                textAnchor="middle"
                opacity={labelsOpacity}
              >
                Business
              </text>
              <text
                x="340"
                y="140"
                fill={diagramColor}
                fontSize="14"
                fontFamily={T.fontSans}
                fontWeight="600"
                textAnchor="middle"
                opacity={labelsOpacity}
              >
                Technology
              </text>
              <text
                x="250"
                y="340"
                fill={diagramColor}
                fontSize="14"
                fontFamily={T.fontSans}
                fontWeight="600"
                textAnchor="middle"
                opacity={labelsOpacity}
              >
                UX
              </text>
              <text
                x="250"
                y="210"
                fill="white"
                fontSize="20"
                fontFamily={T.fontDisplay}
                fontWeight="700"
                textAnchor="middle"
                opacity={pmOpacity}
              >
                PM
              </text>
            </svg>
          </div>
        </FadeIn>

        {/* Content preview */}
        <div style={{ opacity: contentOpacity }}>
          <p
            style={{
              fontFamily: T.fontSerif,
              fontSize: 16,
              lineHeight: 1.8,
              color: T.inkLight,
              marginBottom: 20,
            }}
          >
            Product management sits at the intersection of business, technology,
            and user experience. A product manager is responsible for the
            strategy, roadmap, and feature definition of a product.
          </p>

          {/* Exercise card */}
          <div
            style={{
              borderLeft: `2px solid ${T.accent}`,
              paddingLeft: 20,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 12,
                letterSpacing: 1,
                textTransform: "uppercase" as const,
                color: T.accent,
                marginBottom: 10,
              }}
            >
              Exercise
            </div>
            <p
              style={{
                fontFamily: T.fontSerif,
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.7,
                marginBottom: 12,
              }}
            >
              Think about a product you use daily. Identify one decision the PM
              likely made at the intersection of business, technology, and UX.
            </p>
            <span
              style={{
                fontFamily: T.fontSerif,
                color: T.accentDark,
                fontSize: 15,
              }}
            >
              Discuss with your tutor →
            </span>
          </div>
        </div>
      </div>
      <SceneIntro label="Lesson View" tagline="Deep content with hands-on exercises." />
    </AbsoluteFill>
  );
};
