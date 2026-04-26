# Module Page Refresh — "Codex" Layout

Implementation plan for the single-module detail page at
`/#/<courseId>/module/<moduleNumber>` (e.g. `/#/ms-pm-history/module/1`).

This is a refresh of the existing Editorial Refined module page. The mock
lives in `direction-editorial-module.jsx` (`EditorialModuleCodex`); use it
as the visual source of truth.

---

## 1. Goal

Replace the current module page with a layout structured like the spread
of a printed codex:

- A fixed left **folio gutter** containing only the large module numeral
  and a "Module One" eyebrow, separated from the reading column by a
  hairline rule that runs the full page height.
- A wide **reading column** with the module title, deck, a pull‑quote,
  the lesson list, a "Further reading" reveal, and a footer pointing to
  the next module.

The single biggest fix vs. the previous version: roman numerals for
each lesson **belong inside the reading column**, baseline‑aligned to
their lesson title — not floating in the gutter.

---

## 2. Page structure

Top‑level grid:

```
┌──────────┬────────────────────────────────────────────────┐
│  120px   │  reading column (1fr)                          │
│  gutter  │                                                │
│          │   folio nav (← course title  · folio N · time) │
│  big "1" │   eyebrow: MODULE ONE                          │
│  MODULE  │   <h1>Origins: Excel and the First PM</h1>     │
│  ONE     │   deck (italic)                                │
│          │                                                │
│  │       │   pull‑quote (red left rule, italic)           │
│  │       │                                                │
│  │       │   § Contents ────────────  3 lessons           │
│  │       │   ┌ 40px ┬ title ······ pp. 001–014            │
│  │       │   │  i.  │ summary (upright)                   │
│  │       │   │      │ KEY IDEA  one‑line aphorism         │
│  │       │   ├──────┼──────────────────────────────       │
│  │       │   │  ii. │ ...                                 │
│  │       │                                                │
│  │       │   ▸ Further reading (2)                        │
│  │       │   End of module I  ·  Module 2: → next         │
└──────────┴────────────────────────────────────────────────┘
```

The vertical rule between gutter and reading column should run the full
height of the page, not just behind the numeral.

---

## 3. Tokens

Reuse the existing Editorial Refined palette (already in use elsewhere):

```ts
const editorial = {
  paper:     "#FBF7EE",
  paperDeep: "#F3ECDB",
  ink:       "#1F1A14",
  inkSoft:   "#5C4F40",
  inkMute:   "#9A8B79",
  rule:      "#D9CDB6",
  ruleSoft:  "#E6DCC4",
  accent:    "#A8412A",   // editorial red
  serif:     "'Cormorant Garamond', 'Lora', serif",
  body:      "'Lora', Georgia, serif",
  sans:      "'DM Mono', 'IBM Plex Mono', ui-monospace, monospace",
};
```

---

## 4. Component contract

Existing data model already has what we need; the page just needs to be
passed the resolved module:

```ts
type Lesson = {
  id: string;
  roman: string;          // "i", "ii", "iii"
  title: string;
  summary: string;        // 1–3 sentences
  keyIdea: string;        // single‑line aphorism for the "KEY IDEA" line
  pages: string;          // "001–014"
  reviewed: boolean;
};

type Module = {
  courseId: string;
  courseTitle: string;
  number: number;             // 1
  numberRoman: string;        // "I"
  numberWord: string;         // "ONE"
  title: string;
  deck: string;               // one‑sentence italic deck
  pullQuote?: string;         // optional
  pullQuoteAttribution?: string;
  estimatedMinutes: number;
  totalLessons: number;
  lessons: Lesson[];
  furtherReading: { kind: string; title: string; author: string; year: number; length: string }[];
  nextModule: { number: number; title: string } | null;
  prevModule: { number: number; title: string } | null;
};
```

`keyIdea` is new — if you don't have it on existing modules yet, fall
back to omitting that line per‑lesson.

---

## 5. Layout details

### 5.1 Folio gutter (left, 120px)

- Vertical hairline rule on the **right edge**, full page height.
- ~64px top padding.
- Module numeral: serif italic display, `font-size: 130px`, color =
  accent red, centered.
- Caption beneath: sans/mono caps, 9px, letter‑spacing 2.5,
  `MODULE ONE` (the spelled‑out word, not the digit).
- Nothing else in the gutter. **No floating roman numerals.**

### 5.2 Folio nav (top of reading column)

- Hairline bottom border.
- Left side: red link `← {course title}`.
- Right side: muted `Folio {N} · ~{minutes} min`.
- All small caps, mono, 10px.

### 5.3 Title block

- Eyebrow (small mono caps, accent): `Module one`.
- `<h1>`: serif display, 64px, weight 600, `letter-spacing: -1`,
  `text-wrap: balance`, upright.
- Deck (`<p>`): body serif, 19px, italic, `inkSoft`, `max-width: 62ch`.
  This is the **only** italic body copy on the page besides the
  pull‑quote.

### 5.4 Pull‑quote

- 2px solid accent left rule.
- Inner text: serif display, 28px, italic, weight 500, `text-wrap: pretty`,
  `max-width: 52ch`.
- Attribution beneath: sans caps, 10px, muted: `— Jabe Blumenthal · 1986`.

### 5.5 Section header `§ Contents`

- Mono caps 11px, `§ Contents`, then a 1px ink rule that flexes to fill,
  then right‑aligned muted `{n} lessons`.

### 5.6 Lesson row (the part that was broken)

CSS Grid with **3 columns** + a follow‑on grid row for body content:

```css
display: grid;
grid-template-columns: 40px 1fr auto;
column-gap: 14px;
align-items: baseline;
padding: 20px 0 22px;
border-bottom: 0.5px dotted var(--rule);
```

Row 1, three children:

1. **Roman index** — col 1, right‑aligned, serif display italic 22px,
   weight 500, accent color. Sits at the title baseline because the row
   is `align-items: baseline`.
2. **Title + leader dots** — col 2, a flex row containing:
   - Title: serif display, 26px, weight 600, line‑height 1.15.
   - Leader: `flex: 1; border-bottom: 0.5px dotted var(--rule); margin: 0 12px; transform: translateY(-6px)`.
3. **Page range** — col 3, mono 10px muted, `pp. 001–014`.

Row 2, body content spans cols 2–3:

```css
grid-column: 2 / span 2;
margin-top: 8px;
```

Inside:
- Summary paragraph — body serif, 15.5px, line‑height 1.55, **upright**
  (was italic — drop it), `inkSoft`, `max-width: 62ch`.
- Key idea line — flex row with two children:
  - Label: sans caps, 9px, letter‑spacing 2, accent: `Key idea`.
  - Aphorism: body serif, 14px, **upright**, ink, `max-width: 60ch`.

### 5.7 Further reading reveal

- Mono caps 11px label: `▸ Further reading ({n})`.
- Each entry is a flex row:
  - 90px column with `kind` (Essay / Interview / …) in sans caps accent.
  - Title in body serif 14px, upright.
  - Right side: muted mono `{author} · {year} · {length}`.
- Hairline top border per entry.

### 5.8 Footer

- 0.5px ink top border.
- Left: muted mono caps `End of module {numberRoman}`.
- Right: serif display italic 24px, accent: `Module {next.number}: {next.title} →`.
- If `nextModule` is null, show `End of course →` linking back to the
  course detail page.

---

## 6. Italic discipline

The most important typographic rule for this layout:

**Italics are reserved for voice‑change moments only.** Specifically:

- ✅ The deck (one paragraph under the title).
- ✅ The pull‑quote.
- ✅ Decorative serif numerals (the big "1" in the gutter) and the roman
  index marks beside each lesson.
- ✅ The "Module {N}: {title} →" footer link (it's a colophon flourish).

Everything else is upright:

- ❌ Lesson summaries.
- ❌ Key‑idea lines.
- ❌ Further‑reading titles.
- ❌ Tutor notes / prerequisite labels / status strings.
- ❌ Stat numbers (lessons / reading time / reviewed).
- ❌ "Read §i →" CTAs (use sans caps, 10px, accent — mark them as labels,
  not asides).

If you find yourself writing `font-style: italic` on body copy, ask
whether the surrounding text is actually a voice change. If not, leave
it upright.

---

## 7. Responsive notes

- Below ~840px: collapse the gutter into a horizontal masthead at the
  top of the reading column (numeral on the left, eyebrow caption on
  the right), drop the vertical rule, and let the reading column fill
  the viewport.
- Lesson rows: keep the 3‑column grid down to ~640px; below that, stack
  page range under the title and let the leader dots disappear.

---

## 8. Routing & data wiring

- Route: `/#/<courseId>/module/<moduleNumber>` (existing pattern,
  unchanged).
- Data: resolve `module = course.modules[moduleNumber - 1]`. The mock
  hard‑codes `MODULE` for `ms-pm-history` module 1 — replace with the
  real fetch from your existing module store.
- `prevModule` / `nextModule` are derived from the surrounding modules
  in the course, not stored on the module itself.

---

## 9. Acceptance checklist

- [ ] Roman numerals (`i`, `ii`, `iii`) sit baseline‑aligned to each
      lesson title in the reading column. None float in the left gutter.
- [ ] The left gutter contains exactly two pieces of content: the
      module numeral and the `MODULE ONE` caption.
- [ ] Lesson summary and key‑idea text both align to the **title's**
      left edge, not the roman numeral's.
- [ ] No italic body copy except the deck and pull‑quote.
- [ ] Folio nav, eyebrow, and "Read §" CTAs use the mono sans caps
      style at 9–11px.
- [ ] Footer points to the next module by name, with the `→` glyph,
      in accent color.
- [ ] Falls back gracefully when `nextModule`, `pullQuote`, or
      `keyIdea` are absent.

---

## 10. Reference

The mock implementation is in `direction-editorial-module.jsx`,
function `EditorialModuleCodex`. Treat it as the canonical source for
spacing, type sizes, and tokens. Differences between this plan and the
mock should be resolved in favor of the mock.
