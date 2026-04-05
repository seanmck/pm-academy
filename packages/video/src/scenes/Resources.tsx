import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { SceneIntro } from "../components/SceneIntro";

const BOOKS = [
  { title: "Inspired", author: "Marty Cagan", color: MODULE_COLORS[0] },
  { title: "Continuous Discovery Habits", author: "Teresa Torres", color: MODULE_COLORS[1] },
  { title: "Measure What Matters", author: "John Doerr", color: MODULE_COLORS[3] },
];

const ARTICLES = [
  { title: "Good PM / Bad PM", author: "Ben Horowitz", color: MODULE_COLORS[0] },
  { title: "RICE: Simple Prioritization for PMs", author: "Sean McBride", color: MODULE_COLORS[2] },
  { title: "How to Build Your Product Roadmap", author: "Lenny Rachitsky", color: MODULE_COLORS[4] },
];

const VIDEOS = [
  { title: "What Do Product Managers Do?", source: "Product School", color: MODULE_COLORS[0] },
  { title: "How to Talk to Users", source: "Y Combinator", color: MODULE_COLORS[1] },
  { title: "Good vs Bad Product Strategy", source: "Shreyas Doshi", color: MODULE_COLORS[4] },
];

export const Resources: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade out
  const exitOpacity = interpolate(frame, [540, 600], [1, 0], {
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
          maxWidth: 820,
          width: "100%",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "36px 44px 36px 104px",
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

        {/* Header */}
        <FadeIn delay={155} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 12,
              letterSpacing: 1.5,
              textTransform: "uppercase" as const,
              color: T.inkMuted,
              marginBottom: 8,
            }}
          >
            Further reading for every module
          </div>
          <h2
            style={{
              fontFamily: T.fontSerif,
              fontSize: 28,
              fontWeight: 500,
              color: T.ink,
              margin: "0 0 24px",
            }}
          >
            Books, Articles & Videos
          </h2>
        </FadeIn>

        {/* Three columns */}
        <div style={{ display: "flex", gap: 20 }}>
          {/* Books column */}
          <div style={{ flex: 1 }}>
            <FadeIn delay={215} durationFrames={25}>
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase" as const,
                  color: T.inkMuted,
                  marginBottom: 12,
                }}
              >
                Books
              </div>
            </FadeIn>
            {BOOKS.map((b, i) => {
              const s = spring({
                frame: Math.max(0, frame - (245 + i * 45)),
                fps,
                config: { damping: 18, stiffness: 100, mass: 0.7 },
              });
              const translateY = interpolate(s, [0, 1], [20, 0]);
              const opacity = interpolate(s, [0, 1], [0, 1]);

              return (
                <div
                  key={b.title}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    marginBottom: 14,
                    paddingLeft: 12,
                    borderLeft: `2px solid ${b.color}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 15,
                      fontWeight: 500,
                      color: T.ink,
                      marginBottom: 2,
                    }}
                  >
                    {b.title}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      fontStyle: "italic",
                      color: T.inkMuted,
                    }}
                  >
                    {b.author}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Articles column */}
          <div style={{ flex: 1 }}>
            <FadeIn delay={315} durationFrames={25}>
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase" as const,
                  color: T.inkMuted,
                  marginBottom: 12,
                }}
              >
                Articles
              </div>
            </FadeIn>
            {ARTICLES.map((a, i) => {
              const s = spring({
                frame: Math.max(0, frame - (345 + i * 45)),
                fps,
                config: { damping: 18, stiffness: 100, mass: 0.7 },
              });
              const translateY = interpolate(s, [0, 1], [20, 0]);
              const opacity = interpolate(s, [0, 1], [0, 1]);

              return (
                <div
                  key={a.title}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    marginBottom: 14,
                    paddingLeft: 12,
                    borderLeft: `2px solid ${a.color}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 15,
                      fontWeight: 500,
                      color: T.ink,
                      marginBottom: 2,
                    }}
                  >
                    {a.title}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      fontStyle: "italic",
                      color: T.inkMuted,
                    }}
                  >
                    {a.author}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Videos column */}
          <div style={{ flex: 1 }}>
            <FadeIn delay={415} durationFrames={25}>
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase" as const,
                  color: T.inkMuted,
                  marginBottom: 12,
                }}
              >
                Videos
              </div>
            </FadeIn>
            {VIDEOS.map((v, i) => {
              const s = spring({
                frame: Math.max(0, frame - (445 + i * 45)),
                fps,
                config: { damping: 18, stiffness: 100, mass: 0.7 },
              });
              const translateY = interpolate(s, [0, 1], [20, 0]);
              const opacity = interpolate(s, [0, 1], [0, 1]);

              return (
                <div
                  key={v.title}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    marginBottom: 14,
                    paddingLeft: 12,
                    borderLeft: `2px solid ${v.color}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 15,
                      fontWeight: 500,
                      color: T.ink,
                      marginBottom: 2,
                    }}
                  >
                    {v.title}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 13,
                      fontStyle: "italic",
                      color: T.inkMuted,
                    }}
                  >
                    {v.source}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SceneIntro label="Curated Resources" tagline="Books, articles, and videos for every module." />
    </AbsoluteFill>
  );
};
