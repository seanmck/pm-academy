# Splash Page Design — Two-Zone Layout

## Overview

Replace the minimal LoginPage (dark background, single sign-in button) with a warm, two-zone splash page using the Seminar Notebook theme. The page should make sign-in the clear primary action while previewing the curriculum below.

## Layout

### Top Zone — Welcome + Sign-in

- Background: `var(--paper)` (`#FFFEF9`)
- Centered, generous vertical padding
- Content:
  - "PM ACADEMY" — small caps, sans-serif, `letter-spacing: 2px`, `color: var(--ink-muted)`
  - "Product Management Foundations" — serif, 28px, `font-weight: 500`, `color: var(--ink)`
  - "A self-paced syllabus in five modules, tailored to your role" — serif italic, 14px, `color: var(--ink-muted)`
  - **"Sign in with Microsoft →"** — the only filled button on the page: `background: var(--accent-dark)`, `color: var(--paper)`, `border-radius: 6px`, `padding: 12px 28px`, sans-serif, `font-weight: 500`

### Divider

- `border-bottom: 1.5px solid var(--margin-line)` on the top zone

### Bottom Zone — Syllabus Preview

- Background: `var(--paper-alt)` (`#F9F5EC`)
- Left margin line at `left: 72px`, `1.5px solid var(--margin-line)`, `opacity: 0.6`
- Content area `padding-left: 100px` (content starts right of margin line)
- "SYLLABUS OVERVIEW" — small caps label, sans-serif, `color: var(--ink-muted)`
- Five module entries, each with:
  - Module number in the margin (serif, 18px, module accent color, `opacity: 0.45`)
  - Module title (serif, 14px, `font-weight: 500`, `color: var(--ink)`)
  - Short description (serif italic, 12px, `color: var(--ink-muted)`)
  - Separated by `0.5px solid var(--paper-rule)` horizontal rules
- Feature callouts below modules (serif italic, 12px, `color: var(--ink-muted)`):
  - "Exercises and examples tailored to your role"
  - "AI tutor available throughout"
- Footer: "15 sections · 5 module exams"

### Responsive (below 600px)

- Margin line and margin numbers disappear
- Module numbers move inline above the title
- Content padding-left reduces to 20px
- All other content stacks naturally (already centered/single-column)

## Implementation Scope

- Modify the `LoginPage` component in `packages/frontend/src/App.tsx`
- Import `COURSE_DATA` from `@pm-academy/shared` for module names/descriptions
- Load `Lora` font from Google Fonts (add to `index.html`)
- No new files, no routing changes, no backend changes
- No changes to `AuthProvider`, `msalConfig`, or MSAL login flow

## Module Data

Pull from `COURSE_DATA` to keep in sync. Short descriptions for the splash page:

| # | Title | Description |
|---|-------|-------------|
| 1 | The PM Role | What PMs do, working with eng, stakeholders |
| 2 | Discovery & Research | Interviews, problem framing, insight |
| 3 | Prioritization | RICE, MoSCoW, value-effort mapping |
| 4 | Metrics & Outcomes | North star metrics, OKRs |
| 5 | Strategy & Roadmapping | Vision, roadmaps, alignment |

Note: These descriptions are for the splash page only. The full module subtitles from `COURSE_DATA` may differ — use whichever is available in the shared data, or hardcode these if the shared data doesn't include short descriptions.

## What This Does NOT Change

- Authentication flow (MSAL redirect login, same as today)
- Any post-login behavior (onboarding, dashboard, etc.)
- Backend / API
- Other components
