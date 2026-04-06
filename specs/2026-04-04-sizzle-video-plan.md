# Azure Cloud Native Azure Cloud Native PM Academy Sizzle Video — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Remotion-based video package that renders a polished 75-second sizzle video showcasing Azure Cloud Native PM Academy's features.

**Architecture:** New `packages/video/` workspace using Remotion v4. Seven scene components composed via `<Series>`. Reuses theme tokens and SVG diagrams from existing packages. Renders to MP4 via CLI.

**Tech Stack:** Remotion 4.x, React 18, TypeScript, @remotion/google-fonts, @remotion/cli

---

## File Structure

```
packages/video/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── src/
│   ├── Root.tsx              # registerRoot entry point
│   ├── Video.tsx             # Top-level Composition with Series
│   ├── theme.ts              # Re-export theme + video-specific constants
│   ├── fonts.ts              # Google Fonts loading (Lora, DM Sans, Playfair Display)
│   ├── scenes/
│   │   ├── TitleCard.tsx
│   │   ├── SplashPage.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LessonDeepDive.tsx
│   │   ├── AiCoach.tsx
│   │   └── Closing.tsx
│   └── components/
│       ├── FadeIn.tsx
│       ├── TypeWriter.tsx
│       └── AnimatedBar.tsx
├── public/
│   └── music.mp3
└── out/                      # gitignored
```

---

### Task 1: Scaffold the Remotion package

**Files:**
- Create: `packages/video/package.json`
- Create: `packages/video/tsconfig.json`
- Create: `packages/video/remotion.config.ts`
- Create: `packages/video/src/Root.tsx`
- Create: `packages/video/src/Video.tsx`
- Create: `packages/video/src/theme.ts`
- Create: `packages/video/src/fonts.ts`
- Modify: `package.json` (root — add workspace)
- Create: `packages/video/public/.gitkeep`

- [ ] **Step 1: Create `packages/video/package.json`**

```json
{
  "name": "@pm-academy/video",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "studio": "remotion studio",
    "render": "remotion render src/Root.tsx Video out/sizzle.mp4"
  },
  "dependencies": {
    "@pm-academy/shared": "*",
    "@remotion/cli": "^4.0.0",
    "@remotion/google-fonts": "^4.0.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "remotion": "^4.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.6.0"
  }
}
```

- [ ] **Step 2: Create `packages/video/tsconfig.json`**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "jsx": "react-jsx",
    "declaration": false,
    "declarationMap": false,
    "noEmit": true
  },
  "include": ["src"]
}
```

- [ ] **Step 3: Create `packages/video/remotion.config.ts`**

```ts
import { Config } from "@remotion/cli/config";

Config.setOverwriteOutput(true);
Config.setVideoImageFormat("jpeg");
```

- [ ] **Step 4: Create `packages/video/src/fonts.ts`**

```ts
import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const { fontFamily: fontSerif } = loadLora();
const { fontFamily: fontSans } = loadDMSans();
const { fontFamily: fontDisplay } = loadPlayfair();

export { fontSerif, fontSans, fontDisplay };
```

- [ ] **Step 5: Create `packages/video/src/theme.ts`**

This re-exports the app's visual constants with Remotion-loaded font families, so scenes use the correct fonts without relying on browser-loaded Google Fonts stylesheets.

```ts
import { fontSerif, fontSans, fontDisplay } from "./fonts";

// Matches packages/frontend/src/theme.ts
export const T = {
  paper: "#FFFEF9",
  paperAlt: "#F9F5EC",
  paperRule: "#F0EBE3",
  marginLine: "#EBD5D0",
  ink: "#3D3530",
  inkLight: "#6B5F55",
  inkMuted: "#B8A89A",
  accent: "#D4A89A",
  accentWarm: "#C4956A",
  accentDark: "#8B6F5E",
  success: "#7A9A6E",
  successLight: "#E8F0E4",
  fontSerif,
  fontSans,
  fontDisplay,
} as const;

// UI module colors (from frontend theme)
export const MODULE_COLORS = [
  "#C4816E", // Module 1: Muted terracotta
  "#7B7F8E", // Module 2: Muted slate
  "#8DAF96", // Module 3: Muted sage
  "#C4A860", // Module 4: Muted ochre
  "#8295AD", // Module 5: Muted steel blue
];

// Diagram module colors (brighter, from diagrams/index.tsx)
export const DIAGRAM_COLORS = [
  "#E07A5F", // Module 1
  "#3D405B", // Module 2
  "#81B29A", // Module 3
  "#F2CC8F", // Module 4
  "#6A85B6", // Module 5
];

// Video timing (frames at 60fps)
export const FPS = 60;
export const SCENE_DURATIONS = {
  titleCard: 480,      // 8s
  splashPage: 480,     // 8s
  onboarding: 600,     // 10s
  dashboard: 720,      // 12s
  lessonDeepDive: 900, // 15s
  aiCoach: 720,        // 12s
  closing: 600,        // 10s
} as const;

export const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);
```

- [ ] **Step 6: Create `packages/video/src/Video.tsx`**

```tsx
import { Composition } from "remotion";
import { FPS, TOTAL_DURATION } from "./theme";

const Video: React.FC = () => {
  return null; // Placeholder — scenes added in Task 3+
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={Video}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
```

- [ ] **Step 7: Create `packages/video/src/Root.tsx`**

```tsx
import { registerRoot } from "remotion";
import { RemotionVideo } from "./Video";

registerRoot(RemotionVideo);
```

- [ ] **Step 8: Add workspace to root `package.json`**

In the root `package.json`, add `"packages/video"` to the `workspaces` array:

```json
{
  "workspaces": [
    "packages/shared",
    "packages/api",
    "packages/frontend",
    "packages/video"
  ]
}
```

- [ ] **Step 9: Create `packages/video/public/.gitkeep` and add `out/` to `.gitignore`**

Create `packages/video/public/.gitkeep` (empty file — this is where `music.mp3` will go).

Add to the project's `.gitignore`:
```
packages/video/out/
```

- [ ] **Step 10: Install dependencies and verify**

Run: `cd /home/seanmck/repos/github.com/seanmck/pm-academy && npm install`

Expected: Clean install, `packages/video/node_modules` linked.

Run: `cd packages/video && npx remotion studio`

Expected: Remotion Studio opens in browser showing the empty "Video" composition at 1920x1080.

Stop the studio (Ctrl+C).

- [ ] **Step 11: Commit**

```bash
git add packages/video/ package.json .gitignore
git commit -m "feat(video): scaffold Remotion package with theme and fonts"
```

---

### Task 2: Build reusable animation components

**Files:**
- Create: `packages/video/src/components/FadeIn.tsx`
- Create: `packages/video/src/components/TypeWriter.tsx`
- Create: `packages/video/src/components/AnimatedBar.tsx`

- [ ] **Step 1: Create `packages/video/src/components/FadeIn.tsx`**

Wraps children with a fade-in + upward drift animation. `delay` is the frame offset within the current sequence at which the animation starts.

```tsx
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
```

- [ ] **Step 2: Create `packages/video/src/components/TypeWriter.tsx`**

Reveals text character by character. `startFrame` is when typing begins within the current sequence.

```tsx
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
```

- [ ] **Step 3: Create `packages/video/src/components/AnimatedBar.tsx`**

A progress bar that fills from 0% to a target width.

```tsx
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
```

- [ ] **Step 4: Verify components compile**

Run: `cd /home/seanmck/repos/github.com/seanmck/pm-academy/packages/video && npx tsc --noEmit`

Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add packages/video/src/components/
git commit -m "feat(video): add FadeIn, TypeWriter, AnimatedBar components"
```

---

### Task 3: Scene 1 — Title Card

**Files:**
- Create: `packages/video/src/scenes/TitleCard.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/TitleCard.tsx`**

```tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out at the end (last 60 frames = 1s)
  const exitOpacity = interpolate(frame, [420, 480], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paper,
        justifyContent: "center",
        alignItems: "center",
        opacity: exitOpacity,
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
```

- [ ] **Step 2: Update `packages/video/src/Video.tsx` to include the first scene**

```tsx
import React from "react";
import { Composition, Series } from "remotion";
import { FPS, TOTAL_DURATION, SCENE_DURATIONS } from "./theme";
import { TitleCard } from "./scenes/TitleCard";

const Video: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.titleCard}>
        <TitleCard />
      </Series.Sequence>
    </Series>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={Video}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
```

- [ ] **Step 3: Preview in studio**

Run: `cd /home/seanmck/repos/github.com/seanmck/pm-academy/packages/video && npx remotion studio`

Expected: Title card renders with "Azure Cloud Native PM Academy" fading in, then heading, then subtitle. Cross-fade at end.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/TitleCard.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Title Card scene"
```

---

### Task 4: Scene 2 — Splash Page (Syllabus Timeline)

**Files:**
- Create: `packages/video/src/scenes/SplashPage.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/SplashPage.tsx`**

Recreates the login page's syllabus timeline with module entries staggering in and the margin line drawing down.

```tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COURSE_DATA } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const SplashPage: React.FC = () => {
  const frame = useCurrentFrame();

  // Margin line draws down over the first 300 frames
  const lineHeight = interpolate(frame, [30, 330], [0, 100], {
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
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          maxWidth: 720,
          width: "100%",
          position: "relative",
          paddingLeft: 80,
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
        <FadeIn delay={10} durationFrames={30}>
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
          <FadeIn key={mod.id} delay={60 + i * 60} durationFrames={40}>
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
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Add SplashPage to `Video.tsx`**

Add import and Series.Sequence after TitleCard:

```tsx
import { SplashPage } from "./scenes/SplashPage";
```

Inside the `<Series>`, after the TitleCard sequence:

```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.splashPage}>
  <SplashPage />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: After title card fades out, syllabus timeline appears with margin line drawing down and module entries staggering in.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/SplashPage.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Splash Page scene with syllabus timeline"
```

---

### Task 5: Scene 3 — Onboarding

**Files:**
- Create: `packages/video/src/scenes/Onboarding.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/Onboarding.tsx`**

```tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { TypeWriter } from "../components/TypeWriter";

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
        opacity: exitOpacity,
      }}
    >
      <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
        <FadeIn delay={10} durationFrames={30}>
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
            Azure Cloud Native PM Academy
          </div>
        </FadeIn>

        <FadeIn delay={30} durationFrames={40}>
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

        <FadeIn delay={60} durationFrames={40}>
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
        <FadeIn delay={100} durationFrames={30}>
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
              text="B2B SaaS for healthcare — we build EHR integrations for mid-size clinics"
              startFrame={140}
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
        <FadeIn delay={120} durationFrames={30}>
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
```

- [ ] **Step 2: Add Onboarding to `Video.tsx`**

Add import:
```tsx
import { Onboarding } from "./scenes/Onboarding";
```

Add Series.Sequence after SplashPage:
```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.onboarding}>
  <Onboarding />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: Welcome heading fades in, domain text types itself, button pulses, "Tailoring your syllabus..." appears.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/Onboarding.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Onboarding scene with typewriter effect"
```

---

### Task 6: Scene 4 — Dashboard

**Files:**
- Create: `packages/video/src/scenes/Dashboard.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/Dashboard.tsx`**

```tsx
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COURSE_DATA } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { AnimatedBar } from "../components/AnimatedBar";

const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];

export const Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Personalizing counter ticks up
  const personalizingCount = Math.min(
    15,
    Math.floor(
      interpolate(frame, [180, 540], [0, 15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );

  // Fade out
  const exitOpacity = interpolate(frame, [660, 720], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paperAlt,
        justifyContent: "center",
        alignItems: "center",
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          maxWidth: 720,
          width: "100%",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 12,
          padding: "48px 40px 48px 100px",
          position: "relative",
        }}
      >
        {/* Margin line */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 0,
            bottom: 0,
            width: 1.5,
            background: T.marginLine,
            opacity: 0.6,
          }}
        />

        {/* Header */}
        <FadeIn delay={10} durationFrames={30}>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 14,
                letterSpacing: 2,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 8,
              }}
            >
              PM ACADEMY
            </div>
            <h1
              style={{
                fontFamily: T.fontSerif,
                fontSize: 32,
                fontWeight: 500,
                color: T.ink,
                margin: "0 0 6px",
              }}
            >
              Product Management Foundations
            </h1>
          </div>
        </FadeIn>

        {/* Domain card */}
        <FadeIn delay={40} durationFrames={30}>
          <div
            style={{
              background: T.paperAlt,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 12,
                letterSpacing: 1.5,
                color: T.inkMuted,
                textTransform: "uppercase" as const,
                marginBottom: 4,
              }}
            >
              TAILORED FOR
            </div>
            <div style={{ fontFamily: T.fontSerif, fontSize: 16, color: T.inkLight }}>
              B2B SaaS for healthcare — EHR integrations
            </div>
          </div>
        </FadeIn>

        {/* Personalizing counter */}
        <FadeIn delay={70} durationFrames={30}>
          <div
            style={{
              fontFamily: T.fontSerif,
              fontSize: 15,
              fontStyle: "italic",
              color: T.inkMuted,
              marginBottom: 8,
            }}
          >
            Tailoring your syllabus — {personalizingCount} of 15 sections
            prepared
          </div>
        </FadeIn>

        {/* Progress bar */}
        <FadeIn delay={90} durationFrames={20}>
          <div style={{ marginBottom: 32 }}>
            <AnimatedBar
              targetPercent={60}
              startFrame={100}
              durationFrames={200}
              height={4}
              fillColor={T.accentWarm}
              trackColor={T.paperRule}
              borderRadius={2}
            />
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 13,
                fontStyle: "italic",
                color: T.inkMuted,
                marginTop: 8,
              }}
            >
              9 of 15 sections reviewed
            </div>
          </div>
        </FadeIn>

        {/* Module list */}
        {COURSE_DATA.map((mod, i) => {
          const slideIn = spring({
            frame: Math.max(0, frame - (150 + i * 70)),
            fps,
            config: { damping: 20, stiffness: 120, mass: 0.8 },
          });
          const translateY = interpolate(slideIn, [0, 1], [30, 0]);
          const opacity = interpolate(slideIn, [0, 1], [0, 1]);

          return (
            <div key={mod.id} style={{ opacity, transform: `translateY(${translateY}px)` }}>
              {i > 0 && (
                <div style={{ height: 0.5, background: T.paperRule }} />
              )}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 0",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: T.fontSerif,
                    fontSize: 22,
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
                      fontFamily: T.fontSans,
                      fontSize: 11,
                      letterSpacing: 1.5,
                      color: T.inkMuted,
                      textTransform: "uppercase" as const,
                      marginBottom: 4,
                    }}
                  >
                    MODULE {MODULE_WORDS[i]}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSerif,
                      fontSize: 22,
                      fontWeight: 500,
                      color: T.ink,
                    }}
                  >
                    {mod.title}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: T.fontSerif,
                    fontSize: 14,
                    fontStyle: "italic",
                    color: T.inkMuted,
                    whiteSpace: "nowrap" as const,
                    marginLeft: 16,
                  }}
                >
                  {i < 3 ? `${3 - i} of 3 reviewed` : "not yet started"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Add Dashboard to `Video.tsx`**

Add import:
```tsx
import { Dashboard } from "./scenes/Dashboard";
```

Add Series.Sequence after Onboarding:
```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.dashboard}>
  <Dashboard />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: Dashboard with header, domain card, progress bar filling, personalizing counter ticking, and module cards sliding in sequentially.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/Dashboard.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Dashboard scene with animated module cards"
```

---

### Task 7: Scene 5 — Lesson Deep-Dive

**Files:**
- Create: `packages/video/src/scenes/LessonDeepDive.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/LessonDeepDive.tsx`**

This scene shows Lesson 1-1 with the PM Venn diagram drawing itself. The diagram is recreated inline (not imported from frontend) to animate the stroke-dashoffset.

```tsx
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { T, MODULE_COLORS, DIAGRAM_COLORS } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const LessonDeepDive: React.FC = () => {
  const frame = useCurrentFrame();

  const diagramColor = DIAGRAM_COLORS[0]; // Module 1: #E07A5F
  const circumference = 2 * Math.PI * 110; // r=110

  // Each circle draws over 120 frames, staggered
  const circle1Offset = interpolate(frame, [120, 240], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circle2Offset = interpolate(frame, [180, 300], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const circle3Offset = interpolate(frame, [240, 360], [circumference, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Labels fade in after circles
  const labelsOpacity = interpolate(frame, [360, 400], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "PM" center text
  const pmOpacity = interpolate(frame, [420, 460], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Content card below diagram
  const contentOpacity = interpolate(frame, [500, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const exitOpacity = interpolate(frame, [840, 900], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paperAlt,
        justifyContent: "center",
        alignItems: "center",
        opacity: exitOpacity,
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
        <FadeIn delay={10} durationFrames={20}>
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
        <FadeIn delay={30} durationFrames={30}>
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
        <FadeIn delay={80} durationFrames={30}>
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
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Add LessonDeepDive to `Video.tsx`**

Add import:
```tsx
import { LessonDeepDive } from "./scenes/LessonDeepDive";
```

Add Series.Sequence after Dashboard:
```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.lessonDeepDive}>
  <LessonDeepDive />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: Lesson header fades in, Venn diagram circles draw themselves, labels appear, "PM" fades in center, content and exercise card fade in below.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/LessonDeepDive.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Lesson Deep-Dive scene with animated Venn diagram"
```

---

### Task 8: Scene 6 — AI Coach

**Files:**
- Create: `packages/video/src/scenes/AiCoach.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/AiCoach.tsx`**

Shows the tutor panel with simulated chat messages appearing sequentially.

```tsx
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";
import { TypeWriter } from "../components/TypeWriter";

const COACH_RESPONSE =
  "Great question! In healthcare SaaS, the PM Venn diagram plays out in specific ways:\n\n" +
  "• Business: EHR integration contracts, compliance requirements, reimbursement models\n" +
  "• Technology: HL7/FHIR interoperability, HIPAA-compliant architecture\n" +
  "• UX: Clinician workflow efficiency, reducing clicks during patient encounters";

export const AiCoach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Panel slides in from right
  const slideIn = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80, mass: 1 },
  });
  const panelX = interpolate(slideIn, [0, 1], [420, 0]);

  // Welcome message appears
  const welcomeOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typing indicator (pulses between frame 100–200)
  const typingDots1 = interpolate(frame, [100, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showTypingDots = frame >= 100 && frame < 200;

  // User message appears at frame 200
  const userMsgOpacity = interpolate(frame, [200, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Second typing indicator (frame 260–340)
  const showTypingDots2 = frame >= 260 && frame < 340;

  // Coach response fades in at frame 340
  const coachResponseOpacity = interpolate(frame, [340, 370], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const exitOpacity = interpolate(frame, [660, 720], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing dots animation
  const dotPhase = (frame % 40) / 40;
  const dot1Opacity = dotPhase < 0.33 ? 1 : 0.3;
  const dot2Opacity = dotPhase >= 0.33 && dotPhase < 0.66 ? 1 : 0.3;
  const dot3Opacity = dotPhase >= 0.66 ? 1 : 0.3;

  const TypingIndicator = () => (
    <div
      style={{
        fontFamily: T.fontSerif,
        fontStyle: "italic",
        color: T.inkMuted,
        fontSize: 16,
        marginBottom: 12,
      }}
    >
      <span style={{ opacity: dot1Opacity }}>.</span>
      <span style={{ opacity: dot2Opacity }}>.</span>
      <span style={{ opacity: dot3Opacity }}>.</span>
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.paperAlt,
        opacity: exitOpacity,
      }}
    >
      {/* Background context: blurred lesson hint */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 120,
          width: 500,
          opacity: 0.3,
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 12,
            letterSpacing: 1.5,
            color: T.inkMuted,
            textTransform: "uppercase" as const,
            marginBottom: 8,
          }}
        >
          MODULE I · SECTION i
        </div>
        <div
          style={{
            fontFamily: T.fontSerif,
            fontSize: 28,
            fontWeight: 500,
            color: T.ink,
          }}
        >
          What is Product Management?
        </div>
      </div>

      {/* Coach panel */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 460,
          height: 560,
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderTopLeftRadius: 16,
          boxShadow: "-4px -4px 20px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          transform: `translateX(${panelX}px)`,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `0.5px solid ${T.paperRule}`,
          }}
        >
          <span
            style={{
              fontFamily: T.fontSerif,
              fontSize: 17,
              color: T.accent,
            }}
          >
            Tutor
          </span>
          <span style={{ color: T.inkMuted, fontSize: 24, lineHeight: 1 }}>
            ×
          </span>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, padding: "18px 18px 10px", overflowY: "hidden" as const }}>
          {/* Welcome message */}
          <div style={{ opacity: welcomeOpacity, marginBottom: 14 }}>
            <div
              style={{
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
              }}
            >
              Let's work through this exercise together. Take your time to think
              through it, then share your answer.
            </div>
          </div>

          {/* First typing indicator */}
          {showTypingDots && <TypingIndicator />}

          {/* User message */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 14,
              opacity: userMsgOpacity,
            }}
          >
            <div
              style={{
                background: T.paperAlt,
                border: `0.5px solid ${T.paperRule}`,
                borderRadius: 8,
                color: T.ink,
                padding: "12px 16px",
                maxWidth: "80%",
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
              }}
            >
              How does the PM Venn diagram apply to healthcare SaaS specifically?
            </div>
          </div>

          {/* Second typing indicator */}
          {showTypingDots2 && <TypingIndicator />}

          {/* Coach response */}
          <div style={{ opacity: coachResponseOpacity }}>
            <div
              style={{ height: 0.5, background: T.paperRule, marginBottom: 14 }}
            />
            <div
              style={{
                color: T.inkLight,
                fontSize: 15,
                lineHeight: 1.6,
                fontFamily: T.fontSerif,
                whiteSpace: "pre-wrap" as const,
              }}
            >
              {COACH_RESPONSE}
            </div>
          </div>
        </div>

        {/* Input */}
        <div
          style={{
            padding: "14px 18px",
            borderTop: `0.5px solid ${T.paperRule}`,
            display: "flex",
            gap: 8,
          }}
        >
          <div
            style={{
              flex: 1,
              background: T.paper,
              border: `0.5px solid ${T.paperRule}`,
              borderRadius: 8,
              padding: "12px 16px",
              color: T.inkMuted,
              fontSize: 15,
              fontFamily: T.fontSerif,
            }}
          >
            Write to your tutor...
          </div>
          <div
            style={{
              color: T.inkMuted,
              fontSize: 20,
              fontFamily: T.fontSerif,
              padding: "12px",
              opacity: 0.5,
            }}
          >
            →
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Add AiCoach to `Video.tsx`**

Add import:
```tsx
import { AiCoach } from "./scenes/AiCoach";
```

Add Series.Sequence after LessonDeepDive:
```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.aiCoach}>
  <AiCoach />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: Panel slides in from right, welcome message appears, typing dots pulse, user message appears, more dots, coach response with healthcare-specific content fades in.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/AiCoach.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add AI Coach scene with simulated chat"
```

---

### Task 9: Scene 7 — Closing

**Files:**
- Create: `packages/video/src/scenes/Closing.tsx`
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Create `packages/video/src/scenes/Closing.tsx`**

```tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();

  // Final fade to black
  const fadeToBlack = interpolate(frame, [500, 600], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: T.paper }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <FadeIn delay={30} durationFrames={50}>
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

          <FadeIn delay={80} durationFrames={50}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontSize: 48,
                fontWeight: 500,
                color: T.ink,
                lineHeight: 1.3,
                marginBottom: 32,
              }}
            >
              Learn PM foundations,
              <br />
              tailored to your world
            </div>
          </FadeIn>

          <FadeIn delay={180} durationFrames={40}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 20,
                color: T.inkMuted,
                display: "flex",
                gap: 20,
                justifyContent: "center",
              }}
            >
              <span>5 Modules</span>
              <span>·</span>
              <span>15 Lessons</span>
              <span>·</span>
              <span>AI-Personalized</span>
            </div>
          </FadeIn>

          <FadeIn delay={260} durationFrames={40}>
            <div
              style={{
                fontFamily: T.fontSerif,
                fontStyle: "italic",
                fontSize: 16,
                color: T.inkMuted,
                marginTop: 40,
              }}
            >
              Interactive coaching · Domain-specific content · Self-paced
            </div>
          </FadeIn>
        </div>
      </AbsoluteFill>

      {/* Fade to black overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: "black",
          opacity: fadeToBlack,
        }}
      />
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Add Closing to `Video.tsx`**

Add import:
```tsx
import { Closing } from "./scenes/Closing";
```

Add Series.Sequence after AiCoach:
```tsx
<Series.Sequence durationInFrames={SCENE_DURATIONS.closing}>
  <Closing />
</Series.Sequence>
```

- [ ] **Step 3: Preview in studio**

Expected: "Azure Cloud Native PM Academy" fades in, tagline appears, stats fade in, then gentle fade to black.

- [ ] **Step 4: Commit**

```bash
git add packages/video/src/scenes/Closing.tsx packages/video/src/Video.tsx
git commit -m "feat(video): add Closing scene"
```

---

### Task 10: Add background music and final render

**Files:**
- Create: `packages/video/public/music.mp3` (manual — download a royalty-free track)
- Modify: `packages/video/src/Video.tsx`

- [ ] **Step 1: Add a royalty-free music track**

Download a royalty-free ambient/electronic track and save it as `packages/video/public/music.mp3`. Good sources:
- [Pixabay Music](https://pixabay.com/music/) (free, no attribution required)
- [Free Music Archive](https://freemusicarchive.org/)

Choose something warm, understated, ~90 seconds. Trim to 75 seconds if needed.

- [ ] **Step 2: Add Audio component to `Video.tsx`**

Update the Video component to include background music with fade in/out:

```tsx
import React from "react";
import { Composition, Series, Audio, staticFile, interpolate } from "remotion";
import { FPS, TOTAL_DURATION, SCENE_DURATIONS } from "./theme";
import { TitleCard } from "./scenes/TitleCard";
import { SplashPage } from "./scenes/SplashPage";
import { Onboarding } from "./scenes/Onboarding";
import { Dashboard } from "./scenes/Dashboard";
import { LessonDeepDive } from "./scenes/LessonDeepDive";
import { AiCoach } from "./scenes/AiCoach";
import { Closing } from "./scenes/Closing";

const Video: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("music.mp3")}
        volume={(f) =>
          interpolate(f, [0, 60, TOTAL_DURATION - 120, TOTAL_DURATION], [0, 0.6, 0.6, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.titleCard}>
          <TitleCard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.splashPage}>
          <SplashPage />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.onboarding}>
          <Onboarding />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.dashboard}>
          <Dashboard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.lessonDeepDive}>
          <LessonDeepDive />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.aiCoach}>
          <AiCoach />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <Closing />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={Video}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
```

- [ ] **Step 3: Preview full video in studio**

Run: `cd /home/seanmck/repos/github.com/seanmck/pm-academy/packages/video && npx remotion studio`

Scrub through all 4500 frames. Verify:
- All 7 scenes play in sequence
- Transitions (fade-outs) look smooth between scenes
- Music fades in and out
- Total duration is ~75 seconds
- No visual glitches or overlapping elements

- [ ] **Step 4: Render the final MP4**

Run: `cd /home/seanmck/repos/github.com/seanmck/pm-academy/packages/video && npx remotion render src/Root.tsx Video out/sizzle.mp4`

Expected: Renders to `packages/video/out/sizzle.mp4`. File should be ~10-30MB depending on compression.

- [ ] **Step 5: Commit**

```bash
git add packages/video/src/Video.tsx packages/video/public/music.mp3
git commit -m "feat(video): add background music and complete video composition"
```

---

### Task 11: Add render script to root package.json

**Files:**
- Modify: `package.json` (root)

- [ ] **Step 1: Add convenience scripts to root `package.json`**

Add to the `scripts` section:

```json
"video:studio": "npm run studio --workspace=@pm-academy/video",
"video:render": "npm run render --workspace=@pm-academy/video"
```

- [ ] **Step 2: Verify scripts work**

Run: `npm run video:render`

Expected: Renders the full video to `packages/video/out/sizzle.mp4`.

- [ ] **Step 3: Commit**

```bash
git add package.json
git commit -m "feat(video): add root-level video render scripts"
```
