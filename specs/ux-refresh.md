# Handoff: Editorial Refined — PM Academy

## Overview

This handoff implements **Editorial Refined**, a visual direction for the PM Academy app (`seanmck/pm-academy`). It evolves the existing "paper" aesthetic in `packages/frontend/src/theme.ts` toward a more deliberate, fine-press *textbook* feel — bigger serif type, real dropcaps, italic Roman-numeral section markers, marginalia in the lesson view, leader-dotted tables of contents.

**Important framing decision:** earlier iterations leaned into a *periodical* metaphor ("Vol. IV · No. 26 · Spring '26", "From the editor", "Continued on p. 016"). This was rejected — content is durable, not seasonal. The metaphor is now **textbook / curriculum**, not magazine. Any periodical-flavored copy you encounter while reading the mocks should be treated as removed; the README copy below is canonical.

The direction touches three screens: **Catalog** (the renamed `/catalog` view), **Course detail** (the `{course: id}` view, currently `Dashboard.tsx` rendering a course), and **Lesson** (the `{course, lesson}` view, currently `LessonView.tsx`). Mobile adaptations are included for Course and Lesson.

## About the Design Files

The files in `mocks/` are **design references created as React + inline-style HTML prototypes**. They are not production code to copy directly. Recreate them in the existing PM Academy codebase using its established patterns:

- React + TypeScript
- The `T` token object in `packages/frontend/src/theme.ts` (extend it; do not replace it)
- The existing component structure in `packages/frontend/src/components/`
- Existing data shapes in `packages/shared/src/` (`Course`, `Module`, `Lesson`, `PersonalizedContent`, etc.)
- Existing helpers (`findCourse`, `findModule`, `parseLessonId`, `quizKey`, `toRoman`, `getModuleColor`, `VIDEOS`, `DIAGRAMS`)

Inline styles in the mocks should become whatever the codebase uses today (it appears to be inline-style objects driven by `T` — keep that pattern).

## Fidelity

**High fidelity** for visual direction, typography, and copy.
**Medium fidelity** for interaction details — the mocks are static; you must wire real navigation, progress, and personalization into the existing view-state machine in `App.tsx`.

The exact pixel sizes are aspirational reference — match them as closely as the existing layout system allows, but don't fight `Breadcrumb`, the global container, or other shared chrome to do it.

---

## Design Tokens

Extend `packages/frontend/src/theme.ts`. The current `T` object already has `paper`, `paperAlt`, `paperRule`, `marginLine`, `ink`, `inkLight`, `inkMuted`, `accent`, `accentDark`, `accentWarm`, `success`, `fontSerif`, `fontSans`. Add or revise:

```ts
// Editorial Refined token additions / revisions
paper:        "#FBF7EE",  // slightly warmer than current #FFFEF9
paperDeep:    "#F3ECDB",  // sidebar / TOC background — NEW
ink:          "#1F1A14",
inkSoft:      "#5C4F40",  // body prose color (rename of inkLight)
inkMute:      "#9A8B79",  // metadata / colophon color
rule:         "#D9CDB6",  // hairline rule color (rename of paperRule)
ruleHeavy:    "#1F1A14",  // 2px section-divider rule (== ink)
accent:       "#A8412A",  // deep editorial red — replaces current accent for this direction
accentSoft:   "#E8C9BA",

// Type stack
fontDisplay:  "'Cormorant Garamond', 'Lora', Georgia, serif",  // NEW — display only
fontSerif:    "'Lora', Georgia, serif",                         // body
fontMono:     "'DM Mono', 'IBM Plex Mono', ui-monospace, monospace",  // labels (replaces fontSans for editorial labels)
```

Add Cormorant Garamond and DM Mono to the Google Fonts import in `index.html`. Cormorant must include italic 400/500/600 — the italic is doing real typographic work (Roman numerals, pull-quotes, drop-caps, subheads).

### Type scale (Editorial Refined)

| Role | Family | Size | Weight | Style | Line-height | Letter-spacing |
|---|---|---|---|---|---|---|
| Title plate H1 | Cormorant | 116 | 500 | italic | 0.95 | -3 |
| Course headline | Cormorant | 96 | 500 | regular | 0.92 | -2.5 |
| Lesson H1 | Cormorant | 92 | 500 | regular | 0.92 | -2.5 |
| Section H2 | Cormorant | 32 | 500 | italic | 1.05 | -0.5 |
| Course card title | Cormorant | 28 | 500 | regular | 1.05 | balance |
| Italic deck / subhead | Lora | 22 | 400 | italic | 1.45 | — |
| Body | Lora | 18 | 400 | regular | 1.75 | — |
| Pull-quote | Cormorant | 38 | 500 | italic | 1.15 | balance |
| Margin note | Lora | 14 | 400 | italic | 1.55 | — |
| Drop-cap | Cormorant | 96 | 600 | italic | 0.78 | accent color |
| Mono label | DM Mono | 10–11 | 400 | uppercase | — | 1.5–3 |

`text-wrap: balance` on display headlines, `text-wrap: pretty` on prose paragraphs.

---

## Screens

### 1. Catalog (`CatalogView.tsx` redesign)

**Purpose:** browse all courses; resume the in-progress one.

**Layout (desktop ≥1024):**
- Page background `paper`, padding `56px 64px`.
- **Title plate**: 2px `ink` rule on top, hairline `ink` rule on bottom. Above the rule: two mono labels — left says "PM Academy · The Curriculum", right says `Tailored for {domain.toLowerCase()}`. Below: H1 italic Cormorant **"The Curriculum"** at 116px, then italic Lora deck **"Six courses on the craft of product management — fundamentals, case studies, and exercises."** at 18px.
- **Lede**: 1fr / 2fr two-column. Left column is a mono label "On the curriculum" in `accent`. Right column is a 22px serif paragraph with a **96px italic dropcap T in `accent`** floated on the first letter. Body: *"The craft of product management is best learned in fragments — a customer interview here, a poorly-chosen metric there. The courses below put those fragments in order, from first principles through the work as it is actually practiced."*
- **Section header**: mono uppercase "§ Continue where you left off" + flex-1 hairline rule + course count.
- **Featured course (in-progress course)**: 1.3fr / 1fr split.
  - Left: mono label "Featured · {category}" in `accent` → H2 64px Cormorant title → 19px italic description in two columns with a hairline column rule between them → footer row with `{n} modules`, `{n} lessons`, `~{h}h`, and italic "in progress →" pinned right.
  - Right: **inline TOC card** on `paperDeep` with a 2px `ink` top rule. Mono label "Table of contents", then per-module rows: italic Roman numeral (`toRoman(m.id)`) in `accent` 24px, module title 17px, leader-dotted line filling the gap, then progress on the right (`{done}/{total}` if any reviewed, otherwise `{n} lessons`). **Do not use page numbers.** Dotted hairline `rule` between rows.
- **Other courses**: `grid-template-columns: 1fr 1fr 1fr`, hairline `ink` top border, hairline `rule` vertical column rules between cards (none on the last column). Each card: mono "№ 02 · {category}" in `inkMute`, 28px Cormorant title, 14px italic description, top-rule + difficulty/duration footer.

**Components touched:** `CatalogView.tsx`. Reuse `findCourse`, course progress derivation. The sort/filter chips currently in `CatalogView` should be preserved but restyled to match the mono-label vocabulary (uppercase, letterspaced, bottom-rule on the active one).

### 2. Course detail (Dashboard / course view)

**Purpose:** read course summary, jump into a module/lesson, see progress.

**Layout:**
- Folio strip top of page, hairline `ink` bottom rule: left "← Curriculum", center "PM Academy", right "Course 01". Mono uppercase, `inkSoft`. **No page numbers.**
- **Volume label**: mono "VOLUME 01 · FOUNDATIONS · BEGINNER" in `accent`.
- **Course headline**: 96px Cormorant, balanced wrap.
- **Italic deck**: 21px Lora italic, max-width 580.
- **Progress block**: top hairline `rule`, mono label "PROGRESS · {done} OF {total}" left, percentage right, then a 2px-tall `paperDeep` track with a solid `ink` fill. Two CTAs: filled `ink` "Resume → 1.III", outline "Change domain". Mono uppercase 12px.
- **Modules section**: § header rule pattern (mono label / flex-1 rule / mono count "05 ENTRIES").
- **Module rows**: 80 / 1fr / 360 grid, hairline `rule` top-border between rows.
  - Numeral column: 56px Cormorant of `toRoman(m.id)`, italic, color `accent` if active (any progress but not complete) else `ink`. Tiny mono "ACTIVE" caption under the numeral if active.
  - Body column: H2 28px module title + 15px description (max-width 540) + mono meta line (`{n} lessons · {done} reviewed · ~{m * 22}min`).
  - Lessons column: each lesson is a 14×14 outlined square checkbox (filled `ink` with white ✓ when complete) + mono `m.id.li+1` index + lesson title (strikethrough `inkMute` if complete).

**Components touched:** likely `Dashboard.tsx` or a new `CourseView.tsx` if you split it out. Hook to `progress`, `findModule`, `quizKey` for completion derivation.

### 3. Lesson (`LessonView.tsx` redesign)

**Purpose:** read the lesson essay, view examples/video/diagram, do the exercise.

**Layout:**
- Folio strip: "← PM Fundamentals · Module I", "PM Academy", "Section ii of vi". `Section {toRoman(lessonIndex+1)} of {toRoman(mod.lessons.length)}`.
- **Header spread**: 1fr / 2.2fr grid.
  - Left: mono "Module I · Section ii" in `accent` → **200px italic Cormorant Roman numeral** (`{toRoman(lessonIndex+1)}.`) in `accent` → mono caption "Tailored for {domain.toLowerCase()}" in `inkMute`.
  - Right: mono "On the work" → H1 92px Cormorant lesson title → 22px italic Lora deck (use `lesson.summary`) → meta row "7 min read · Tailored for {domain} · Last revised {date}".
- **Body grid**: `60px / 1fr / 240px`.
  - **Left rail** (60px): vertical-rl mono "PM Academy / Module I / §ii".
  - **Article column**: render `lesson.content` (or `personalized.content`) with the existing `renderLessonContent` helper, but with these treatments:
    - First paragraph gets a 96px italic accent dropcap on the first character (float-left).
    - Subheads (the `trimmed.endsWith(":")` case in current renderer) become italic 32px Cormorant prefixed with an italic § glyph in `accent`.
    - Numbered lists use italic Roman-numeral counters (i, ii, iii…) in `accent` instead of zero-padded Arabic.
    - One pull-quote per lesson — wrap a chosen sentence in a `blockquote` styled with 2px `ink` top rule and hairline bottom rule, 38px italic Cormorant, balanced wrap. (For a v1, surface this only when content already contains markdown `> ` — otherwise skip it.)
  - **Margin notes column** (240px): replaces nothing in current code — it's new. Hairline `rule` left border. Each note is a mono `accent` uppercase label (e.g. "First read", "See also", "In the wild") + 14px italic body. Below the notes, a recommended-viewing card on `paperDeep` containing the YouTube thumbnail, video title (Cormorant 17px), source/duration in italic mono.
- **Real-world example** sidebar (when `lesson.realWorldExamples` exists): set inside the article column as a 2px `ink`-top-bordered card on `paperDeep`. Mono label "In the wild · A note from {company}" in `accent`, italic 24px Cormorant title, body, italic mono "Takeaway · …".
- **Exercise**: 2px top rule, hairline bottom rule. Header row "✎ Exercise" mono label / flex-1 dotted leader / "~15 min · Discuss with your tutor" right. Body 17px italic Lora. Two CTAs: filled `ink` "Discuss with your tutor →" calls `onOpenCoach({ topic, exercise })`, outline "Save for later".
- **Footer rail**: hairline rule, "Mark as reviewed ✓" outline button left (calls `onMarkComplete(lessonId)`), italic accent "Next · §iii. {nextLesson.title} →" right (calls `onNavigate({ course, lesson: nextLesson.id })`).
- **Colophon**: mono strip "PM Academy · · · End of section". **No page numbers, no "Continued on p. xxx".**

**Components touched:** `LessonView.tsx`. Keep the existing `renderLessonContent`, `renderInline`, breadcrumb, video card, exercise-discuss handler, and mark-complete logic — the redesign is largely visual + a new margin-notes column.

### Mobile adaptations

The desktop magazine spread does not survive a phone. Fall back behavior:

**Lesson (≤640):**
- 96px italic numeral / 38px H1 / 16px italic deck stacked single column.
- Body single column. **Margin notes become inline `<aside>` blocks** with a 2px `accent` left rule and `paperDeep` background — they break up the body text instead of running parallel.
- Pull-quote uses top + bottom rules only (no side rules to crowd the gutter).
- Exercise CTA goes full-width.

**Course (≤640):**
- Volume header centers; 140px italic Cormorant Roman numeral, then 36px H1.
- TOC stacks. Each row: 32px italic numeral on the left, title + italic deck + mono progress on the right, dotted hairline divider between rows.

Implement responsiveness using existing breakpoints (the current code uses a `@media (max-width: 600px)` hide-margin-line rule — extend that pattern).

**Catalog mobile:** not designed. Recommended approach: feature-card stack (in-progress at top, full-bleed) followed by a single-column compact list of remaining courses. **Confirm with design before building** — I did not mock this.

---

## Interactions & Behavior

Preserve all existing navigation contracts:

- `onNavigate(view)` — same `ViewState` union.
- `onMarkComplete(lessonId)` — wired to the existing button.
- `onOpenCoach({ topic, exercise })` — wired to "Discuss with your tutor".
- Personalization: same `personalizedContent` lookup, same "tailored" badge logic, same fallback message when `course.supportsTailoring` and no personalization yet.
- Diagrams: the inline `[diagram]` marker still resolves to `DIAGRAMS[lessonId]`. Container styling: hairline `rule` border, 8px radius, 28px vertical margin.
- Video: hover state goes from hairline `rule` → 1px `accent`. Otherwise unchanged.
- The existing markdown-image syntax (`![caption](url)`) keeps working.

No new animations. Hover states are 200ms color-only transitions, matching what's there.

## State Management

Nothing new. All state lives where it does today (`App.tsx`'s `useState` for view, `progress`, `personalizedContent`, etc.).

## Copy Diffs (canonical — apply these)

| Where | Old | New |
|---|---|---|
| Catalog title plate | "Vol. IV · No. 26 · Spring '26" | "PM Academy · The Curriculum" |
| Catalog H1 | "PM Academy" | "The Curriculum" |
| Catalog deck | "A quarterly review of the practice — courses, case studies, and field reports." | "Six courses on the craft of product management — fundamentals, case studies, and exercises." |
| Catalog lede label | "From the editor" | "On the curriculum" |
| Catalog § header | "§ Continue your reading" | "§ Continue where you left off" |
| Catalog TOC progress | "p. 024" placeholders | actual `{n} lessons` count |
| Course folio | "← Catalog / PM Academy / Course One / p. 001" | "← Curriculum / PM Academy / Course 01" |
| Lesson folio | "The PM Academy Quarterly · Vol. IV · No. 26 · p. 014 ▸ 015" | "PM Academy · Section ii of vi" |
| Lesson kicker | "An essay on the work" | "On the work" |
| Lesson meta | "Reading time · 7 min · Tailored edition · Set in Cormorant & Lora" | "7 min read · Tailored for {domain} · Last revised {month '26}" |
| Lesson colophon | "Continued on p. 016" | "End of section" |
| Real-world example body | "Stripe's payments team runs a quarterly impact pass…" | "Stripe's payments team runs a regular impact pass…" |

**Rule of thumb for any future copy:** use textbook/curriculum vocabulary (curriculum, course, section, revised), not periodical (issue, volume, quarterly, edition, page, masthead, editor). Italic Roman numerals and `§` glyphs are typographic — keep those.

## Assets

- Add Google Fonts: Cormorant Garamond (italic 400/500/600), Lora (kept), DM Mono.
- No new images. Existing `VIDEOS` thumbnails and `DIAGRAMS` components are reused.

## Files

- `mocks/direction-editorial.jsx` — desktop catalog + course detail
- `mocks/direction-editorial-lesson.jsx` — desktop lesson view
- `mocks/direction-editorial-mobile.jsx` — mobile course + lesson
- `mocks/data.jsx` — placeholder data shape used by the mocks (mirrors real `Course`/`Module`/`Lesson` types loosely)

## Suggested PR sequence

To keep the PR reviewable, split:

1. **Tokens** — extend `theme.ts`, add font imports. No visual changes yet.
2. **Catalog redesign** — `CatalogView.tsx` only.
3. **Course detail** — Dashboard or new `CourseView.tsx`.
4. **Lesson redesign** — `LessonView.tsx`, including the margin-notes column. This is the biggest one.
5. **Mobile pass** — responsive rules across all three.

Each step should be visually self-consistent on its own.
