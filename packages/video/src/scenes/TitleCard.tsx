import React from "react";
import { AbsoluteFill } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const TitleCard: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paper,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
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
              Azure Cloud Native PM Academy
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
    </AbsoluteFill>
  );
};
