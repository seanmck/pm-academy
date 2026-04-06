# Azure Cloud Native Azure Cloud Native PM Academy Sizzle Video — Design Spec

**Date:** 2026-04-04
**Audience:** Internal — stakeholders, investors, team
**Quality bar:** Polished, investor-grade
**Approach:** Remotion (React-based programmatic video)

## Overview

A fully automated sizzle video for Azure Cloud Native PM Academy, built as a Remotion project in the monorepo. Each scene is a React component that recreates app screens with choreographed animations. Running one command produces an MP4 file. The video can be regenerated whenever the app evolves.

## Format

- **Resolution:** 1920×1080
- **Frame rate:** 60fps
- **Duration:** ~75 seconds (~4500 frames)
- **Output:** H.264 MP4 via FFmpeg
- **Audio:** Royalty-free background music, no voiceover (text overlays carry the narrative)

## Storyboard

### Scene 1 — Title Card (0s–8s, 480 frames)

- Warm paper background (`#FFFEF9`) fades in
- "Azure Cloud Native PM Academy" in DM Sans uppercase, letterSpacing 2, fades up (frames 30–90)
- "Product Management Foundations" in Lora italic, fades up below (frames 90–180)
- Hold, then cross-fade to next scene

### Scene 2 — Splash/Login (8s–16s, 480 frames)

- Recreates the syllabus timeline from the login page
- Module entries stagger in from left (one every ~60 frames), each with its colored dot and title
- Decorative margin line draws itself top-to-bottom as entries appear

### Scene 3 — Onboarding (16s–26s, 600 frames)

- Centered layout: "Welcome" heading fades in
- Textarea appears, typewriter effect types "B2B SaaS for healthcare"
- Submit button glows/pulses, then "click" animation (slight scale)
- Progress text appears: "Personalizing your course..."

### Scene 4 — Dashboard (26s–38s, 720 frames)

- Header fades in: "PM ACADEMY" + domain greeting
- Progress bar animates from 0% → 60%
- Five module cards slide up in sequence (~120 frames apart), each with colored left border
- Personalization counter ticks from 0/15 → 15/15

### Scene 5 — Lesson Deep-Dive (38s–53s, 900 frames)

- Back link + module/lesson label fade in
- Lesson title in Playfair Display, fades up
- "PERSONALIZED" badge pops in
- PM Venn diagram (Lesson 1-1) draws itself — three circles via stroke-dashoffset, labels fade in, "PM" text at center
- Content card fades in below with lesson text

### Scene 6 — AI Coach (53s–65s, 720 frames)

- Coach panel slides in from right edge
- Welcome message appears
- Typing indicator pulses (3 dots)
- User message types in: "How does this apply to healthcare SaaS?"
- Typing indicator again
- Coach response fades in (2-3 lines of domain-specific guidance)

### Scene 7 — Closing (65s–75s, 600 frames)

- Fade to warm paper background
- "Azure Cloud Native PM Academy" in Lora, centered
- Three stats fade in: "5 Modules · 15 Lessons · AI-Personalized"
- Hold, gentle fade to black

## Animation Approach

- **Text:** Fade-in with slight upward drift (translateY +10px → 0), staggered by element
- **Cards:** Slide in from below with Remotion `spring()` easing, ~200ms stagger
- **SVG diagrams:** Stroke-dashoffset animation (circles/paths draw themselves)
- **Progress bars:** Width animates from 0% to target over ~1.5s
- **Typing effect:** Character-by-character reveal at ~40ms per character
- **Transitions:** Cross-fades and subtle scale between scenes

All elements are native React components rendered at full resolution — no screenshots or screen recordings.

## Design Language

Matches the app exactly:

- **Backgrounds:** `#FFFEF9` (paper), `#F9F5EC` (paper alt), `#13132a` (diagram dark)
- **Module colors (UI/cards):** `#C4816E`, `#7B7F8E`, `#8DAF96`, `#C4A860`, `#8295AD` (from theme.ts)
- **Module colors (diagrams):** `#E07A5F`, `#3D405B`, `#81B29A`, `#F2CC8F`, `#6A85B6` (from diagrams/index.tsx)
- **Typography:** DM Sans (UI/body), Lora (secondary headers), Playfair Display (main headings)
- **Theme tokens:** Imported from `packages/frontend/src/theme.ts`
- **SVG diagrams:** Imported from `packages/frontend/src/diagrams/index.tsx`

## Audio

- Royalty-free ambient/electronic background track in `packages/video/assets/music.mp3`
- Fades in at start, fades out at end
- No voiceover — text overlays carry the narrative
- Voiceover can be added later (TTS or recorded) without changing scene structure

## Project Structure

```
packages/video/
├── package.json              # remotion, @remotion/cli, @remotion/bundler
├── tsconfig.json
├── remotion.config.ts        # 1920x1080, 60fps, codec settings
├── src/
│   ├── index.ts              # registerRoot entry point
│   ├── Video.tsx             # Top-level Composition — scene sequence
│   ├── scenes/
│   │   ├── TitleCard.tsx
│   │   ├── SplashPage.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LessonDeepDive.tsx
│   │   ├── AiCoach.tsx
│   │   └── Closing.tsx
│   ├── components/
│   │   ├── FadeIn.tsx        # Fade + upward drift wrapper
│   │   ├── TypeWriter.tsx    # Character-by-character text reveal
│   │   ├── DrawSvg.tsx       # Stroke-dashoffset animation wrapper
│   │   └── ProgressBar.tsx   # Animated fill bar
│   └── constants.ts          # FPS, scene durations, re-exported theme
├── assets/
│   └── music.mp3             # Background track
└── out/                      # Rendered output (gitignored)
```

## Dependencies

- `remotion`, `@remotion/cli`, `@remotion/bundler` — core Remotion
- `@remotion/google-fonts` — load DM Sans, Lora, Playfair Display
- Imports from `packages/frontend/src/theme.ts` (colors, font names)
- Imports from `packages/frontend/src/diagrams/index.tsx` (SVG components)

## Commands

```bash
# Development preview (browser-based timeline)
cd packages/video && npx remotion studio

# Render to MP4
cd packages/video && npx remotion render src/index.ts Video out/sizzle.mp4
```

## Out of Scope

- TTS voiceover (can be added later)
- CI/CD rendering pipeline
- Multiple output formats/resolutions
- Interactive/clickable video
