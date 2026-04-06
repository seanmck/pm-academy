# Seminar Notebook Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate all frontend components from the dark theme to the Seminar Notebook theme — warm paper tones, Lora serif typography, margin-line layout, and renamed terminology.

**Architecture:** Create a shared theme constants file, then update each component one at a time. The splash page (LoginPage) is already themed. All changes are purely presentational — no logic, data model, or API changes.

**Tech Stack:** React 18, TypeScript, inline styles, Lora + DM Sans fonts (already loaded in index.html)

**Reference:** Theme spec at `specs/2026-04-04-splash-page-design.md` and the full Seminar Notebook theme spec provided by the user during brainstorming.

---

### Task 1: Create theme constants file

**Files:**
- Create: `packages/frontend/src/theme.ts`

This file centralizes all color tokens, module colors, and font references so components don't hardcode hex values.

- [ ] **Step 1: Create the theme file**

```typescript
// packages/frontend/src/theme.ts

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

  fontSerif: "'Lora', serif",
  fontSans: "'DM Sans', sans-serif",
} as const;

export const MODULE_COLORS = [
  "#C4816E", // Module 1: Muted terracotta
  "#7B7F8E", // Module 2: Muted slate
  "#8DAF96", // Module 3: Muted sage
  "#C4A860", // Module 4: Muted ochre
  "#8295AD", // Module 5: Muted steel blue
];
```

- [ ] **Step 2: Update index.html base styles**

Change the body background and default text color from dark to paper:

In `packages/frontend/index.html`, change:
```html
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'DM Sans', sans-serif;
    background: #0f0f1a;
    color: #eee;
    min-height: 100vh;
  }
</style>
```
to:
```html
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'DM Sans', sans-serif;
    background: #F9F5EC;
    color: #3D3530;
    min-height: 100vh;
  }
</style>
```

- [ ] **Step 3: Update App.tsx — move MODULE_COLORS to theme import and update loading state**

In `packages/frontend/src/App.tsx`:
- Remove the local `MODULE_COLORS` constant
- Import `T` and `MODULE_COLORS` from `../theme` (used by LoginPage)
- Update the loading spinner (MainApp, around line 202) from dark theme to paper theme:

Change the loading div's style from:
```typescript
color: "#888",
fontFamily: "'DM Sans', sans-serif",
```
to:
```typescript
color: "#B8A89A",
fontFamily: "'Lora', serif",
fontStyle: "italic",
```
And change the loading text from `"Loading..."` to `"preparing..."`.

- [ ] **Step 4: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`
Expected: no errors

- [ ] **Step 5: Commit**

```bash
git add packages/frontend/src/theme.ts packages/frontend/index.html packages/frontend/src/App.tsx
git commit -m "Add theme constants file and update base styles to Seminar Notebook"
```

---

### Task 2: Theme the Onboarding component

**Files:**
- Modify: `packages/frontend/src/components/Onboarding.tsx`

Apply the Seminar Notebook onboarding spec: warm paper background, serif typography, text-link-style actions, no filled buttons.

- [ ] **Step 1: Rewrite Onboarding.tsx**

Replace the entire component with the themed version. Key changes:
- Background: `#0f0f1a` → `T.paper`
- Brand: Playfair Display coral → DM Sans small caps `T.inkMuted`
- Title: Playfair white → Lora `T.ink`
- Body text: DM Sans `#888` → Lora `T.inkLight`
- Textarea: dark bg → `T.paper` bg with `T.paperRule` border, serif font
- Submit button: coral filled → text link style `T.accentDark`, serif
- Skip link: `#666` → Lora italic `T.inkMuted`
- Terminology: "Personalize My Course →" → "Begin the syllabus →", "Skip — use generic examples" → "Skip — use general examples"
- Label: Add "YOUR ROLE, INDUSTRY, OR COMPANY CONTEXT" small caps label above textarea
- Description text: Update to match spec — "To tailor this syllabus to your work, describe your role. We'll adapt all examples, exercises, and tutoring to your context."

Full replacement for the return JSX:

```tsx
return (
  <div
    style={{
      background: T.paper,
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    }}
  >
    <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 11,
          letterSpacing: 2,
          color: T.inkMuted,
          textTransform: "uppercase" as const,
          marginBottom: 24,
        }}
      >
        Azure Cloud Native PM Academy
      </div>

      <h1
        style={{
          fontFamily: T.fontSerif,
          fontSize: 28,
          fontWeight: 500,
          color: T.ink,
          marginBottom: 16,
        }}
      >
        Welcome
      </h1>

      <p
        style={{
          fontFamily: T.fontSerif,
          color: T.inkLight,
          fontSize: 14,
          lineHeight: 1.8,
          marginBottom: 32,
        }}
      >
        To tailor this syllabus to your work, describe your role.
        We'll adapt all examples, exercises, and tutoring to your context.
      </p>

      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 10,
          letterSpacing: 1.5,
          color: T.inkMuted,
          textTransform: "uppercase" as const,
          textAlign: "left" as const,
          marginBottom: 8,
        }}
      >
        Your role, industry, or company context
      </div>

      <textarea
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        placeholder="e.g., B2B SaaS for healthcare — we build EHR integrations for mid-size clinics"
        rows={4}
        style={{
          width: "100%",
          background: T.paper,
          border: `0.5px solid ${T.paperRule}`,
          borderRadius: 8,
          padding: 16,
          color: T.ink,
          fontFamily: T.fontSerif,
          fontSize: 14,
          resize: "vertical",
          outline: "none",
          marginBottom: 28,
        }}
      />

      <div
        onClick={!domain.trim() || loading ? undefined : handleSubmit}
        style={{
          fontFamily: T.fontSerif,
          fontSize: 16,
          color: !domain.trim() || loading ? T.inkMuted : T.accentDark,
          cursor: domain.trim() && !loading ? "pointer" : "default",
          marginBottom: 20,
        }}
        onMouseEnter={(e) => {
          if (domain.trim() && !loading)
            e.currentTarget.style.textDecoration = "underline";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.textDecoration = "none";
        }}
      >
        {loading ? "preparing..." : "Begin the syllabus →"}
      </div>

      <div
        onClick={loading ? undefined : handleSkip}
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 13,
          color: T.inkMuted,
          cursor: loading ? "default" : "pointer",
        }}
        onMouseEnter={(e) => {
          if (!loading) e.currentTarget.style.textDecoration = "underline";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.textDecoration = "none";
        }}
      >
        Skip — use general examples
      </div>
    </div>
  </div>
);
```

Add import at top: `import { T } from "../theme";`

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Commit**

```bash
git add packages/frontend/src/components/Onboarding.tsx
git commit -m "Theme Onboarding component with Seminar Notebook style"
```

---

### Task 3: Theme the Dashboard (Syllabus) component

**Files:**
- Modify: `packages/frontend/src/components/Dashboard.tsx`

The dashboard becomes the "Syllabus". Key changes: margin-line layout with module numbers in margin, text-based progress (no progress bars), paper backgrounds, serif typography, renamed terminology.

- [ ] **Step 1: Rewrite Dashboard.tsx**

Import `T` and `MODULE_COLORS` from `"../theme"`. Replace the entire return JSX.

Key transformations:
- Remove all dark backgrounds (`#1a1a2e`, `#0f0f1a`)
- Container: `background: T.paper`, `border: 0.5px solid ${T.paperRule}`, `borderRadius: 12`
- Outer page: `background: T.paperAlt` (set on body via index.html already)
- Brand: `"◈ PM ACADEMY"` coral → `"PM ACADEMY"` in DM Sans small caps, `T.inkMuted`
- Title: `"Product Management Foundations"` in Lora 28px `T.ink`
- Subtitle: `"A self-paced syllabus in five modules"` in Lora italic `T.inkMuted`
- Progress: Replace progress bar with text — `"{completedLessons} of {totalLessons} sections reviewed · {quizCount} of 5 module exams complete"` in Lora 13px `T.inkMuted`
- Personalizing: Replace progress bar with text — `"Tailoring your syllabus — {personalizingCount} of {totalLessons} sections prepared"` in Lora italic `T.inkMuted`
- Domain card: `background: T.paperAlt`, `border: 0.5px solid ${T.paperRule}`, label "TAILORED FOR" in small caps, "Change" as text link not button
- Module cards: Use margin-line layout. Each card has:
  - Module number in left margin (Lora 20px, `MODULE_COLORS[i]`, `opacity: 0.45`)
  - "MODULE ONE" label in DM Sans small caps `T.inkMuted`
  - Module title in Lora 20px `T.ink`
  - Right side: completion text `"3 of 3 reviewed"` or `"not yet started"` in Lora italic `T.inkMuted`
  - Hover: background shifts to `T.paperAlt`, margin number gains full opacity
  - No border-left colored bars
  - Separated by `T.paperRule` dividers, not cards

Number-word mapping for module labels:
```typescript
const MODULE_WORDS = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];
```

Full structure for the main content area — wrap everything in a paper card with margin line:

```tsx
<div style={{ background: T.paperAlt, minHeight: "100vh", padding: "40px 24px" }}>
  <div style={{
    maxWidth: 720,
    margin: "0 auto",
    background: T.paper,
    border: `0.5px solid ${T.paperRule}`,
    borderRadius: 12,
    padding: "48px 40px 48px 100px",
    position: "relative",
  }}>
    {/* Margin line */}
    <div style={{
      position: "absolute", left: 72, top: 0, bottom: 0,
      width: 1.5, background: T.marginLine, opacity: 0.6,
    }} />

    {/* Header */}
    ...

    {/* Domain card */}
    ...

    {/* Progress text */}
    ...

    {/* Module entries */}
    {COURSE_DATA.map((mod, i) => {
      const moduleLessons = mod.lessons;
      const completedInModule = moduleLessons.filter(l => progress[l.id]?.completed).length;
      const quizKey = `quiz-${mod.id}`;
      const quizProgress = progress[quizKey];

      return (
        <div key={mod.id}>
          <div
            onClick={() => onNavigate({ module: mod.id })}
            style={{
              position: "relative",
              padding: "16px 0",
              cursor: "pointer",
              transition: "background 150ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = T.paperAlt;
              const numEl = e.currentTarget.querySelector("[data-margin-num]") as HTMLElement;
              if (numEl) numEl.style.opacity = "1";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              const numEl = e.currentTarget.querySelector("[data-margin-num]") as HTMLElement;
              if (numEl) numEl.style.opacity = "0.45";
            }}
          >
            <div
              data-margin-num
              style={{
                position: "absolute", left: -44,
                fontFamily: T.fontSerif, fontSize: 20, fontWeight: 500,
                textAlign: "right", width: 28,
                color: MODULE_COLORS[i], opacity: 0.45,
                transition: "opacity 150ms ease",
              }}
            >
              {mod.id}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div>
                <div style={{
                  fontFamily: T.fontSans, fontSize: 10, letterSpacing: 1.5,
                  color: T.inkMuted, textTransform: "uppercase", marginBottom: 4,
                }}>
                  MODULE {MODULE_WORDS[i]}
                </div>
                <div style={{
                  fontFamily: T.fontSerif, fontSize: 20, fontWeight: 500, color: T.ink,
                }}>
                  {mod.title}
                </div>
              </div>
              <div style={{
                fontFamily: T.fontSerif, fontStyle: "italic", fontSize: 13,
                color: T.inkMuted, flexShrink: 0, marginLeft: 16,
              }}>
                {completedInModule === 0
                  ? "not yet started"
                  : `${completedInModule} of ${moduleLessons.length} reviewed`}
                {quizProgress?.quizScore != null && ` · exam ${quizProgress.quizScore}/${quizProgress.quizTotal}`}
              </div>
            </div>
          </div>
          {i < COURSE_DATA.length - 1 && (
            <div style={{ height: 0.5, background: T.paperRule }} />
          )}
        </div>
      );
    })}
  </div>
</div>
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Commit**

```bash
git add packages/frontend/src/components/Dashboard.tsx
git commit -m "Theme Dashboard as Syllabus with Seminar Notebook margin layout"
```

---

### Task 4: Theme the ModuleView component

**Files:**
- Modify: `packages/frontend/src/components/ModuleView.tsx`

Apply margin-line layout, roman numeral numbering, renamed terminology (Section, Module exam).

- [ ] **Step 1: Rewrite ModuleView.tsx**

Import `T` and `MODULE_COLORS` from `"../theme"`.

Key transformations:
- Breadcrumb: `"← Back to Dashboard"` → `"← Syllabus"` in `T.accentDark`
- Module header: Large number in margin (Lora 32px, module color), "MODULE THREE" small caps label, title in Lora 24px, description in Lora italic
- Lesson list: Roman numeral numbering in margin (`i.`, `ii.`, `iii.`), separated by `T.paperRule` lines not cards
  - Lesson title: Lora 14px `T.ink`
  - Status on right in italic: `"reviewed ✓"` (success green), or no annotation
  - Personalized → `"tailored"` in italic `T.accentWarm`
  - Content badges: "diagram", "video", "exercise" in `T.inkMuted` separated by middot (determine from data: DiagramComponent exists, VIDEOS[id] exists, lesson.exercise exists)
  - Hover: title shifts to `T.accentDark`
  - No card backgrounds, no borders — just rows with horizontal rules
- Quiz card: `background: T.paperAlt`, `border: 0.5px solid ${T.paperRule}`, `borderRadius: 8`
  - Label: "Module exam" in DM Sans small caps
  - Details: "3 questions" or "Score: 2/3" in Lora italic
  - Button: text link style `"Begin exam"` or `"Retake"` in `T.accentDark`, not a filled button

Roman numeral helper:
```typescript
const ROMAN = ["i", "ii", "iii", "iv", "v"];
```

Wrap in the same paper-card + margin-line container used in Dashboard:
```tsx
<div style={{ background: T.paperAlt, minHeight: "100vh", padding: "40px 24px" }}>
  <div style={{
    maxWidth: 720, margin: "0 auto",
    background: T.paper, border: `0.5px solid ${T.paperRule}`, borderRadius: 12,
    padding: "40px 40px 40px 100px", position: "relative",
  }}>
    <div style={{
      position: "absolute", left: 72, top: 0, bottom: 0,
      width: 1.5, background: T.marginLine, opacity: 0.6,
    }} />
    ...content...
  </div>
</div>
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Commit**

```bash
git add packages/frontend/src/components/ModuleView.tsx
git commit -m "Theme ModuleView with margin layout, roman numerals, and notebook style"
```

---

### Task 5: Theme the LessonView component

**Files:**
- Modify: `packages/frontend/src/components/LessonView.tsx`

The primary reading experience. Should feel like a well-typeset page.

- [ ] **Step 1: Rewrite LessonView.tsx**

Import `T` and `MODULE_COLORS` from `"../theme"`.

Key transformations:
- Breadcrumb: `"← Back to Module {id}"` → `"← Module {id}: {title}"` in `T.accentDark`
- Header: `"MODULE III · SECTION ii"` in small caps module color, title in Lora 24px `T.ink`
- Badges: `"COMPLETED"` → `"reviewed ✓"` in Lora italic `T.success` (no badge background), `"PERSONALIZED"` → `"tailored"` in Lora italic `T.accentWarm`
- Content: No card background. Serif body text, 15px, `lineHeight: 1.8`, `color: T.inkLight`. Paragraphs separated by `1.5em` margin.
- Generating note: `"Tailored content may be preparing. This is the standard version."` in Lora italic `T.inkMuted`
- Video card: `border: 0.5px solid ${T.paperRule}`, `borderRadius: 8`, warm style
  - Label: "Recommended viewing" in small caps `T.inkMuted`
  - Title in Lora `T.ink`
  - Source in italic `T.inkMuted`
  - `"Watch on YouTube ↗"` in `T.accentDark`
- Exercise: No card background. `borderLeft: 2px solid ${T.accent}`, `paddingLeft: 20`
  - Label: "Exercise" in DM Sans small caps `T.accent` (not all-caps bold)
  - Text in Lora 14px `T.inkLight`
  - Coach button: `"Discuss with your tutor →"` text link in `T.accentDark`
- Mark complete: `background: T.paperAlt`, `border: 0.5px solid ${T.paperRule}`, serif text `T.inkLight`. Hover: border shifts to `T.accent`. Once completed, replace with `"reviewed ✓"` in Lora italic `T.success`.
- Next section: `"Next section →"` text link in `T.accentDark`, right-aligned

Roman numeral mapping for section label (reuse `ROMAN` array or compute from lesson index).

Wrap in paper-card + margin-line container.

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Commit**

```bash
git add packages/frontend/src/components/LessonView.tsx
git commit -m "Theme LessonView with Seminar Notebook reading experience"
```

---

### Task 6: Theme the QuizView (Module Exam) component

**Files:**
- Modify: `packages/frontend/src/components/QuizView.tsx`

Rename to "Module exam" terminology, apply paper styling.

- [ ] **Step 1: Rewrite QuizView.tsx**

Import `T` and `MODULE_COLORS` from `"../theme"`.

Key transformations:
- Breadcrumb: `"← Back to Module {id}"` → `"← Module {id}: {title}"` in `T.accentDark`
- Progress: `"Question 1 of 3"` in Lora italic `T.inkMuted`. Remove progress bar entirely.
- Question text: Lora 18px `T.ink`
- Answer choices: Each in a row with `borderBottom: 0.5px solid ${T.paperRule}`, padding 16px
  - Text: Lora 14px `T.inkLight`
  - No letter labels (A, B, C, D)
  - Hover: background shifts to `T.paperAlt`, a small `T.accent` dot appears to the left
  - Selected: `background: T.paperAlt`, left border in module color
  - Submitted correct: left border `T.success`, `background: T.successLight`
  - Submitted incorrect: left border `T.accent`, light warm tint background
- Submit button: text link style in `T.accentDark`, not filled
- Results screen:
  - `"Exam complete"` in Lora 22px
  - `"You answered 2 of 3 correctly"` in Lora `T.inkLight` — no big number, no percentage
  - Each question reviewed with left border: `T.success` for correct, `T.accent` for incorrect
  - `"Return to module"` as text link in `T.accentDark`
  - `"Retake"` as text link in `T.accentDark`

Wrap in paper-card + margin-line container.

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Commit**

```bash
git add packages/frontend/src/components/QuizView.tsx
git commit -m "Theme QuizView as Module Exam with Seminar Notebook style"
```

---

### Task 7: Theme the CoachPanel (Tutor) component

**Files:**
- Modify: `packages/frontend/src/components/CoachPanel.tsx`
- Modify: `packages/frontend/src/App.tsx` (floating button)

Rename to "Tutor", apply notebook aesthetic.

- [ ] **Step 1: Rewrite CoachPanel.tsx**

Import `T` from `"../theme"`.

Key transformations:
- Panel: `background: T.paper`, `border: 0.5px solid ${T.paperRule}`, `boxShadow: "-4px -4px 20px rgba(0,0,0,0.08)"`
- Header: "Tutor" in Lora 15px `T.accent` — no icon, no "◈"
- Close: `"×"` in `T.inkMuted`
- Tutor messages: No background bubble. Serif text `T.inkLight`, separated by `T.paperRule` horizontal lines between messages.
- User messages: `background: T.paperAlt`, `border: 0.5px solid ${T.paperRule}`, `borderRadius: 8`, Lora text `T.ink`, right-aligned
- Loading: `"thinking..."` in Lora italic `T.inkMuted` — no background bubble
- Input: `background: T.paper`, `border: 0.5px solid ${T.paperRule}`, Lora font, placeholder `"Write to your tutor..."` in Lora italic
- Send button: `"→"` character in `T.accentDark`, no background — just the arrow as a clickable element
- Panel header border: `0.5px solid ${T.paperRule}`

- [ ] **Step 2: Update the floating tutor button in App.tsx**

In `packages/frontend/src/App.tsx`, find where `CoachPanel` is rendered and the floating button that opens it. Currently there's no floating button (coach is opened from lesson exercises). Add a floating "tutor" pill in the bottom-right:

In the `MainApp` component, before the `CoachPanel` component, add:

```tsx
{!coachOpen && (
  <div
    onClick={() => handleOpenCoach()}
    style={{
      position: "fixed",
      bottom: 24,
      right: 24,
      fontFamily: T.fontSerif,
      fontStyle: "italic",
      fontSize: 13,
      color: T.accentDark,
      background: T.paper,
      border: `0.5px solid ${T.paperRule}`,
      borderRadius: 20,
      padding: "8px 16px",
      cursor: "pointer",
      zIndex: 999,
      transition: "background 150ms ease",
    }}
    onMouseEnter={(e) => { e.currentTarget.style.background = T.paperAlt; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = T.paper; }}
  >
    tutor
  </div>
)}
```

Import `T` at the top of App.tsx (if not already imported).

- [ ] **Step 3: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 4: Commit**

```bash
git add packages/frontend/src/components/CoachPanel.tsx packages/frontend/src/App.tsx
git commit -m "Theme CoachPanel as Tutor with Seminar Notebook style, add floating pill"
```

---

### Task 8: Final polish and responsive styles

**Files:**
- Modify: `packages/frontend/src/App.tsx` (add responsive CSS for margin line)

- [ ] **Step 1: Add global responsive styles**

In `packages/frontend/src/App.tsx`, the LoginPage already has a `<style>` tag for responsive margin-line hiding. Move this to be global (rendered once in the App component) so all views benefit:

In the `App` component's return, add a shared style block:

```tsx
<>
  <style>{`
    @media (max-width: 600px) {
      .margin-line { display: none !important; }
      .margin-num { display: none !important; }
      .paper-card { padding-left: 20px !important; }
    }
  `}</style>
  ...rest of app...
</>
```

Add `className="margin-line"` to all margin line divs, `className="margin-num"` to all margin number divs, and `className="paper-card"` to all paper content cards across Dashboard, ModuleView, LessonView, and QuizView.

Note: LoginPage already has the `className="margin-line"` on its margin div.

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit -p packages/frontend/tsconfig.json`

- [ ] **Step 3: Visual spot-check**

Run the dev server and check each view:
- `npm run dev` (from project root)
- Open http://localhost:5173 (with `VITE_AUTH_DISABLED=true`)
- Check: Onboarding, Syllabus (dashboard), Module view, Lesson view, Quiz, Tutor panel
- Verify: warm paper backgrounds, serif typography, margin lines, correct terminology, no dark-theme remnants

- [ ] **Step 4: Commit**

```bash
git add packages/frontend/src/App.tsx packages/frontend/src/components/
git commit -m "Add responsive styles for Seminar Notebook margin layout"
```
