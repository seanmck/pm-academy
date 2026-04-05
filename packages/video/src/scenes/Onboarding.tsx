import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { TypeWriter } from "../components/TypeWriter";
import { SceneIntro } from "../components/SceneIntro";

export const Onboarding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Button pulse after typing finishes (~frame 300)
  const buttonScale = spring({
    frame: Math.max(0, frame - 340),
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.5 },
  });
  const buttonScaleValue = interpolate(buttonScale, [0, 1], [1, 1.05]);

  // "Personalizing..." text fades in after button click
  const personalizingOpacity = interpolate(frame, [400, 440], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const exitOpacity = interpolate(frame, [540, 600], [1, 0], {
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
      <SceneIntro label="Personalization" tagline="Tell us your world. We'll tailor every lesson." />
      <div style={{ maxWidth: 480, width: "100%", textAlign: "center", opacity: exitOpacity }}>
        <FadeIn delay={100} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 14,
              letterSpacing: 2,
              color: T.inkMuted,
              textTransform: "uppercase" as const,
              marginBottom: 48,
            }}
          >
            PM Academy
          </div>
        </FadeIn>

        <FadeIn delay={120} durationFrames={40}>
          <h1
            style={{
              fontFamily: T.fontSerif,
              fontSize: 42,
              fontWeight: 500,
              color: T.ink,
              marginBottom: 16,
            }}
          >
            Welcome
          </h1>
        </FadeIn>

        <FadeIn delay={150} durationFrames={40}>
          <p
            style={{
              fontFamily: T.fontSerif,
              color: T.inkLight,
              fontSize: 18,
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            To tailor this syllabus to your work, describe your role.
          </p>
        </FadeIn>

        {/* Textarea with typewriter */}
        <FadeIn delay={190} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 12,
              letterSpacing: 1.5,
              color: T.inkMuted,
              textTransform: "uppercase" as const,
              textAlign: "left" as const,
              marginBottom: 8,
            }}
          >
            Your role, industry, or company context
          </div>
          <div
            style={{
              width: "100%",
              background: T.paper,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: 16,
              minHeight: 80,
              textAlign: "left" as const,
              boxSizing: "border-box" as const,
              marginBottom: 24,
            }}
          >
            <TypeWriter
              text="PM on Azure Kubernetes Service — I own the AKS developer experience"
              startFrame={230}
              msPerChar={40}
              style={{
                fontFamily: T.fontSerif,
                fontSize: 18,
                color: T.ink,
              }}
            />
          </div>
        </FadeIn>

        {/* Submit button */}
        <FadeIn delay={210} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 20,
              color: T.accentDark,
              transform: `scale(${buttonScaleValue})`,
            }}
          >
            Begin the syllabus →
          </div>
        </FadeIn>

        {/* Personalizing message */}
        <div
          style={{
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 18,
            color: T.inkMuted,
            marginTop: 32,
            opacity: personalizingOpacity,
          }}
        >
          Tailoring your syllabus...
        </div>
      </div>
    </AbsoluteFill>
  );
};
