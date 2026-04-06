# Azure Cloud Native PM Academy — Product Requirements Document

## Overview

Azure Cloud Native PM Academy is a self-paced, AI-powered product management training web app designed for teams that lack budget for traditional PM courses. It combines structured course content (lessons, diagrams, videos, quizzes) with an AI coaching layer that personalizes all content to the learner's domain and provides interactive exercise feedback.

The app is built as a single-page React application (`.jsx`) that renders in the Claude.ai artifact environment. It uses the Anthropic API (Claude Sonnet 4) for two AI-powered features: background content personalization and an interactive coaching chatbot.

---

## Problem Statement

Many teams want foundational PM training but can't afford formal courses ($2,000–$10,000+ per person). Free resources exist but are scattered, unstructured, and generic. There's no accountability, no feedback loop, and no way to make the material relevant to a specific team's domain.

## Solution

A self-contained training platform that:

- Delivers a structured 5-module PM fundamentals curriculum with lessons, diagrams, videos, exercises, and quizzes
- Personalizes all lesson content and exercises to the learner's industry/domain using AI
- Provides an AI coach that gives specific, domain-aware feedback on exercise responses
- Tracks progress with persistent storage across sessions
- Costs less than $0.50 per user in API fees

---

## Target Users

- Teams of 16+ people who need PM fundamentals training
- Mixed experience levels (new to PM or adjacent roles transitioning in)
- Self-paced learners with variable weekly time commitment (30 min to 4 hours)
- Any industry — the personalization layer adapts content to their domain

---

## Architecture

### Tech Stack

- **Frontend:** Single-file React component (`.jsx`), rendered as a Claude.ai artifact
- **Styling:** Inline styles, Google Fonts (DM Sans + Playfair Display), no external CSS framework
- **Storage:** Claude.ai persistent storage API (`window.storage`) for the artifact prototype. For public hosting, replace with a database (see Deployment section)
- **AI Backend:** Anthropic Messages API (`claude-sonnet-4-20250514`) routed through a backend proxy (see Security section). The prototype calls the API directly from the frontend, but any public deployment must use a proxy
- **Videos:** YouTube links that open in a new tab (not embedded iframes, which are blocked in sandboxed environments)
- **Diagrams:** Inline SVG components rendered directly in React

### Data Flow

```
Onboarding → User enters domain description
                ↓
         Authenticate user (login / SSO)
                ↓
         Save profile to database
                ↓
     Trigger background personalization
     (frontend sends requests to backend proxy,
      proxy injects API key + system prompt,
      sequentially processes all 15 lessons)
                ↓
     Cache personalized content to database
                ↓
     Learner browses dashboard, enters lessons
     (personalized content loads from cache if ready,
      falls back to generic content if still processing)
                ↓
     Learner completes exercises → opens AI coach
     (frontend sends message to proxy,
      proxy injects system prompt with domain + exercise context,
      proxies request to Anthropic API)
                ↓
     Progress saved to database after each action
```

### Storage Keys

| Key | Scope | Description |
|-----|-------|-------------|
| `pm-profile` | Personal | `{ domain: string }` — learner's industry/company context |
| `pm-progress` | Personal | `{ [lessonId]: true, [quiz-moduleId]: { score, total } }` — completion state |
| `pm-personalized` | Personal | `{ [lessonId]: { content: string, exercise: string } }` — cached AI-rewritten content |

---

## Course Content Structure

### Modules (5 total, 3 lessons each = 15 lessons)

#### Module 1: The PM Role
- **1-1:** What is Product Management?
- **1-2:** Types of Product Managers
- **1-3:** The PM Toolkit

#### Module 2: Discovery & Research
- **2-1:** Why Discovery Matters
- **2-2:** User Interview Fundamentals
- **2-3:** Other Discovery Methods

#### Module 3: Prioritization
- **3-1:** Why Prioritization is Hard
- **3-2:** Prioritization Frameworks
- **3-3:** Communicating Priorities

#### Module 4: Metrics & Outcomes
- **4-1:** Outputs vs. Outcomes
- **4-2:** OKRs and Goal Setting
- **4-3:** Data-Informed Decision Making

#### Module 5: Strategy & Roadmapping
- **5-1:** Product Strategy Basics
- **5-2:** Roadmapping
- **5-3:** Stakeholder Alignment

### Per-Lesson Anatomy

Each lesson contains:

1. **Header:** Module number, lesson number, title, completion badge, personalization badge
2. **Diagram:** An inline SVG visualization of the lesson's key concept (every lesson has one)
3. **Content:** 150–300 word explanation of the concept with bullet points and examples. When personalized, examples are rewritten for the learner's domain
4. **Video (9 of 15 lessons):** YouTube thumbnail card that opens the video in a new tab on click. Videos are curated from established PM channels (Product School, Y Combinator, Marty Cagan, Dan Olsen, Google Ventures, Mind the Product)
5. **Exercise:** A hands-on prompt asking the learner to apply the concept. When personalized, the scenario is rewritten for their domain. Includes a "Discuss with AI Coach" button
6. **Navigation:** Mark Complete button, Next Lesson button

### Per-Module Quiz

Each module ends with a 3-question multiple choice quiz. Quizzes are not personalized (they test framework knowledge, not domain-specific application). Scores are saved and quizzes can be retaken.

---

## Diagrams (SVG)

Every lesson has a custom inline SVG diagram. These are React components that return `<svg>` elements with a dark background (`#13132a`) and colored elements matching the module's color scheme.

| Lesson | Diagram |
|--------|---------|
| 1-1 | PM Venn Diagram (Business / Technology / UX intersection) |
| 1-2 | PM Types grid (by company stage + by focus area) |
| 1-3 | PM Toolkit Lifecycle (Discover → Define → Prioritize → Measure → loop) |
| 2-1 | Risk reduction curve (risk decreases as discovery time increases) |
| 2-2 | Interview structure (horizontal bars showing time allocation) |
| 2-3 | Triangulation triangle (Quantitative / Qualitative / Market Research) |
| 3-1 | Prioritization traps (4 cards: HiPPO, Recency, Squeaky Wheel, Sunk Cost) |
| 3-2 | Value vs. Effort 2×2 matrix |
| 3-3 | Now / Next / Later roadmap |
| 4-1 | Outputs vs. Outcomes (two boxes with arrow) |
| 4-2 | OKR structure (Objective → 3 Key Results) |
| 4-3 | North Star Metric framework (star → 3 input metrics) |
| 5-1 | Strategy as focused choices (4 stacked question cards) |
| 5-2 | Now / Next / Later roadmap (reuses 3-3) |
| 5-3 | Stakeholder Influence × Interest 2×2 map |

---

## Videos

9 of 15 lessons include a curated YouTube video. Videos are displayed as a clickable thumbnail card with the video title, source channel, and an "Opens on YouTube ↗" badge. Clicking opens the video in a new browser tab.

| Lesson | Video | Source |
|--------|-------|--------|
| 1-1 | What Do Product Managers Do? | Product School |
| 1-3 | A Day in the Life of a Product Manager | Google PM |
| 2-1 | Root Causes of Product Failure | Marty Cagan |
| 2-2 | How to Talk to Users | Y Combinator |
| 3-2 | Prioritization for Product Managers | Dan Olsen |
| 4-1 | Outcomes Over Outputs | Josh Seiden |
| 4-2 | How Google Sets Goals with OKRs | Google Ventures |
| 5-1 | Good vs Bad Product Strategy | Shreyas Doshi |
| 5-3 | Product Leadership & Stakeholders | Mind the Product |

Video IDs are stored in a `videos` object keyed by lesson ID. Thumbnails are loaded from `https://img.youtube.com/vi/{id}/hqdefault.jpg`.

---

## Feature: Personalization

### Onboarding Flow

When no profile exists in storage, the app shows an onboarding screen:

- Large centered layout with the Azure Cloud Native PM Academy logo
- Heading: "Welcome"
- Subheading explaining personalization
- Free-text textarea with placeholder examples:
  - "B2B SaaS for healthcare — we build EHR integrations for mid-size clinics"
  - "E-commerce marketplace for handmade goods, similar to Etsy"
  - "Internal tools team at a fintech startup with 50 employees"
- "Personalize My Course →" button (disabled until text is entered)
- "Skip — use generic examples" link (saves profile with empty domain)

### Background Personalization

After the profile is saved with a non-empty domain:

1. All 15 lessons are queued for personalization
2. Lessons are processed **sequentially** (not in parallel) to avoid rate limiting
3. Each lesson makes one API call that rewrites the content and exercise for the learner's domain
4. Results are cached to storage immediately after each lesson completes
5. A progress bar on the dashboard shows "Personalizing your course content — X/15"
6. If the app is closed mid-process, personalization resumes on next load (only processes lessons not yet cached)

### Personalization API Call

```
Model: claude-sonnet-4-20250514
Max tokens: 1000

System prompt:
"You personalize product management training content for someone in: "{domain}".
Your job is to rewrite lesson content and exercises so the examples, scenarios,
and language are specific to their domain — while keeping all the PM concepts
and frameworks exactly the same. Return ONLY valid JSON with two keys: "content"
(the rewritten lesson content as a string) and "exercise" (the rewritten exercise
prompt as a string). Keep the same length and structure as the original. Do not
add markdown backticks or any wrapper — just raw JSON."

User message:
"Rewrite this lesson for someone in "{domain}":
Title: {title}
Content: {content}
Exercise: {exercise}"
```

Response is parsed as JSON. If parsing fails, the lesson falls back to generic content.

### Display Behavior

- If personalized content exists for a lesson: display it with a "PERSONALIZED" badge
- If personalization is still running for that lesson: show generic content with a subtle inline note ("Personalized version is being prepared — showing standard content for now")
- If user skipped onboarding (empty domain): show generic content, no badges

### Changing Domain

The dashboard shows the current domain in a card with a "Change" button. Clicking it:

1. Clears `pm-profile` from storage
2. Clears `pm-personalized` from storage
3. Clears the in-memory ref
4. Returns to the onboarding screen
5. Progress is preserved (only content resets)

---

## Feature: AI Coach

### Overview

A slide-up chat panel anchored to the bottom-right corner. Accessible two ways:

1. **From an exercise:** Click "Discuss with AI Coach →" in any lesson's exercise section. Opens the coach with full exercise context.
2. **Floating button:** Click the ◈ button in the bottom-right corner. Opens the coach in general mode.

### Panel Specs

- **Position:** Fixed, bottom-right corner
- **Size:** 420px wide × 520px tall
- **Background:** `#1a1a2e`
- **Border radius:** 16px on top-left corner only
- **Shadow:** `-4px -4px 30px rgba(0,0,0,0.5)`
- **Header:** "◈ PM COACH" label + close button
- **Chat area:** Scrollable message list
- **Input area:** Text input + send button

### Context Handling

When opened from an exercise, the coach receives:

```javascript
{
  topic: "Module Title — Lesson Title",
  exercise: "The full exercise prompt text",
  domain: "The learner's domain description"
}
```

The **welcome message** includes the exercise text quoted in a blockquote, inviting the learner to submit their answer or ask for help thinking through it.

The **system prompt** includes:
- Role: Senior PM coach
- Instruction: Concise, practical, encouraging, under 300 words
- Domain context (if available): use domain-specific examples
- Exercise context (if available): guide them through it, evaluate answers, push thinking deeper

When opened via the floating button (no exercise context), the coach opens in general mode with a generic welcome and no exercise in the system prompt.

### Conversation Mechanics

- Full conversation history is sent with each API call
- Messages render as chat bubbles (user = coral, right-aligned; assistant = dark, left-aligned)
- Loading state shows "Thinking..." in italic
- Auto-scrolls to newest message
- Enter key sends message

### API Call

```
Model: claude-sonnet-4-20250514
Max tokens: 1000

System prompt:
"You are a senior PM coach. Be concise, practical, encouraging.
Give specific feedback on exercises. Under 300 words.
{domain context if available}
{topic context if available}
{exercise context if available}"

Messages: full conversation history
```

---

## Feature: Progress Tracking

### Lesson Completion

- Each lesson has a "Mark Complete ✓" button
- Clicking it saves `{ [lessonId]: true }` to progress
- Completed lessons show a green checkmark in the module view
- The button disappears once a lesson is marked complete

### Quiz Completion

- Quizzes save `{ score, total }` on completion
- Module view shows "Quiz ✓" and the score
- Quizzes can be retaken (score is overwritten)

### Dashboard Progress

- Overall progress bar shows percentage of lessons completed (out of 15)
- Each module card shows its own percentage and lesson count
- Progress persists across sessions via `window.storage`

---

## Visual Design

### Color Palette

| Element | Color |
|---------|-------|
| Background | `#0f0f1a` |
| Diagram background | `#13132a` |
| Coach panel | `#1a1a2e` |
| Primary accent | `#E07A5F` (coral) |
| Module 1 | `#E07A5F` |
| Module 2 | `#3D405B` |
| Module 3 | `#81B29A` |
| Module 4 | `#F2CC8F` |
| Module 5 | `#6A85B6` |
| Success/complete | `#81B29A` |
| Personalization | `#6A85B6` |
| Text primary | `#eee` |
| Text secondary | `#888` |
| Text muted | `#666` |
| Borders | `rgba(255,255,255,0.06)` |

### Typography

- **Headings:** Playfair Display (serif), 600–700 weight
- **Body:** DM Sans (sans-serif), 400–700 weight
- **Loaded via:** Google Fonts CDN

### Layout

- Max width: 800px, centered
- Padding: 48px vertical, 32px horizontal
- Card border radius: 10–14px
- Hover effects on interactive cards (border color change, slight translateY)

---

## Cost Estimate

Using Claude Sonnet 4 at $3/M input tokens, $15/M output tokens:

| Feature | API Calls | Input Tokens | Output Tokens | Cost |
|---------|-----------|-------------|--------------|------|
| Personalization (15 lessons) | 15 | ~7,500 | ~6,000 | ~$0.11 |
| Exercise coaching (15 × 3 turns) | 45 | ~29,250 | ~11,250 | ~$0.26 |
| General coaching (~5 questions) | 10 | ~4,000 | ~2,500 | ~$0.05 |
| **Total per user** | **70** | **~40,750** | **~19,750** | **~$0.42** |

| Team Size | Total Cost |
|-----------|-----------|
| 20 people | ~$8.37 |
| 50 people | ~$20.93 |

Prompt caching on system prompts could reduce this by up to 90% on repeated portions.

---

## User Flows

### First-Time User

1. Opens app → sees onboarding screen
2. Types domain description → clicks "Personalize My Course"
3. Profile saved → redirected to dashboard
4. Background personalization starts (progress bar visible)
5. Browses modules → enters a lesson
6. If personalized content ready: sees personalized version with badge
7. If not ready yet: sees generic content with subtle note
8. Completes exercise → opens AI coach → gets domain-specific feedback
9. Marks lesson complete → moves to next lesson
10. Completes module quiz
11. Repeats for all 5 modules

### Returning User

1. Opens app → profile and progress load from storage
2. Dashboard shows current progress and domain
3. Any remaining unpersonalized lessons continue processing in background
4. Resumes where they left off

### Changing Domain

1. Clicks "Change" on domain card in dashboard
2. Profile and personalized content cleared
3. Returns to onboarding screen
4. Progress (lesson completions, quiz scores) preserved
5. Re-enters domain → all 15 lessons re-personalized

---

## View Hierarchy

```
App
├── Onboarding (no profile)
├── Dashboard (default view when profile exists)
│   ├── Domain card + personalization progress
│   ├── Overall progress bar
│   └── Module cards (5)
├── Module View
│   ├── Module header + description
│   ├── Lesson cards (3) with content badges
│   └── Quiz card
├── Lesson View
│   ├── Diagram (SVG)
│   ├── Content (personalized or generic)
│   ├── Video card (if available)
│   ├── Exercise + "Discuss with AI Coach" button
│   └── Mark Complete + Next Lesson buttons
├── Quiz View
│   ├── Question + choices (one at a time)
│   └── Results screen with score
└── AI Coach (overlay panel, bottom-right)
    ├── Welcome message (contextual)
    ├── Chat messages
    └── Input field
```

---

## Security & Abuse Prevention

### The Problem

The prototype calls the Anthropic API directly from the frontend, which works in the sandboxed Claude.ai artifact environment where the API key is managed by the platform. In any public deployment, this architecture would expose the API key in the browser, allowing anyone to extract it and use it for arbitrary API calls at your expense.

### Required: Backend Proxy

All Anthropic API calls must be routed through a backend proxy. The frontend never sees the API key.

**Recommended stack:** A lightweight edge function (Cloudflare Worker, Vercel Edge Function, or AWS Lambda) that:

1. Receives requests from the frontend
2. Validates the user's authentication token
3. Injects the Anthropic API key (stored as an environment variable)
4. Injects or enforces the system prompt server-side (so users can't modify it)
5. Forwards the request to the Anthropic Messages API
6. Returns the response to the frontend

**Proxy endpoints:**

| Endpoint | Purpose | System Prompt Control |
|----------|---------|----------------------|
| `POST /api/personalize` | Lesson personalization | Proxy injects full system prompt; frontend sends only lesson ID |
| `POST /api/coach` | AI coach messages | Proxy injects system prompt with PM coach role; frontend sends conversation history + exercise context |

### System Prompt Enforcement

The proxy must own the system prompt, not the frontend. This prevents users from modifying the prompt to turn the coach into a general-purpose assistant.

The frontend sends structured payloads:

```json
// Personalization request
{
  "lessonId": "2-1",
  "domain": "B2B SaaS for healthcare"
}

// Coach request
{
  "messages": [{"role": "user", "content": "Here's my RICE scoring..."}],
  "topic": "Prioritization — Prioritization Frameworks",
  "exercise": "Take 5 features. Score them using RICE...",
  "domain": "B2B SaaS for healthcare"
}
```

The proxy looks up the lesson content by ID (from its own copy of the course data), constructs the full system prompt, and makes the API call. The frontend never controls the system prompt text.

### Rate Limiting

Enforce per-user rate limits at the proxy layer:

| Limit | Value | Rationale |
|-------|-------|-----------|
| Coach messages per hour | 30 | Enough for ~10 exercises per hour at 3 turns each |
| Coach messages per day | 100 | Enough to complete the full course in a day |
| Personalization calls per day | 20 | Only need 15 total; allows for a domain change |
| Max conversation history length | 20 messages | Prevents token stuffing via very long conversations |
| Max user input length | 2,000 characters | Prevents oversized payloads |

Return `429 Too Many Requests` with a clear message when limits are hit.

### Authentication

Require authentication before any AI feature is accessible. Options by complexity:

1. **Shared access code** (simplest): A single code distributed to the team. Low security but sufficient for internal use
2. **Magic link / email login**: Users enter their email, receive a login link. Allows per-user tracking and rate limiting
3. **Company SSO**: Integrate with existing identity provider (Okta, Google Workspace, etc.). Best for enterprise deployments

The authenticated user ID is used for rate limiting, progress tracking, and personalization caching.

### Spend Cap

Set a monthly usage limit in the Anthropic console as a safety net. Recommended: 2× your expected monthly spend based on team size.

| Team Size | Expected Monthly Cost | Recommended Cap |
|-----------|----------------------|-----------------|
| 20 | ~$8.37 | $25 |
| 50 | ~$20.93 | $50 |
| 100 | ~$41.85 | $100 |

---

## Deployment

### Prototype (Claude.ai Artifact)

The current prototype runs as a single `.jsx` file in the Claude.ai artifact environment:

- API key is handled by the platform (no proxy needed)
- Storage uses `window.storage` (Claude.ai persistent storage API)
- No authentication needed (tied to the user's Claude.ai session)

### Production (Public Hosting)

For a publicly hosted version, the architecture changes:

| Concern | Prototype | Production |
|---------|-----------|------------|
| API calls | Direct from frontend | Via backend proxy |
| API key | Managed by Claude.ai | Environment variable on proxy |
| System prompt | In frontend code | Enforced by proxy |
| Storage | `window.storage` | Database (Supabase, Postgres, Firebase, etc.) |
| Auth | None (Claude.ai session) | Login required (SSO, magic link, or access code) |
| Rate limiting | None | Proxy-level, per-user |
| Spend control | None | Anthropic console spend cap |

**Recommended production stack:**

- **Frontend:** React app on Vercel or Netlify (the `.jsx` can be adapted into a standard React app with minimal changes)
- **Proxy:** Vercel Edge Functions or Cloudflare Workers (single file, <100 lines)
- **Database:** Supabase (free tier covers small teams) or any Postgres instance
- **Auth:** Supabase Auth (email magic link) or Clerk

The frontend code stays almost identical — the only change is swapping API calls from `https://api.anthropic.com/v1/messages` to your proxy endpoint (e.g. `https://your-app.vercel.app/api/coach`), and swapping `window.storage` calls for database reads/writes.

---

## Implementation Notes

### Prototype (artifact) context
- The prototype is a single `.jsx` file that renders as a Claude.ai artifact
- No external dependencies beyond React (available in the artifact environment), Google Fonts, and YouTube thumbnail images
- All state is managed with React hooks (`useState`, `useEffect`, `useRef`)
- The `personalizedRef` (useRef) is used to track accumulated personalized content across async calls, since `useState` closures would go stale during the sequential personalization loop
- SVG diagrams are defined as a `diagrams` object of React component functions keyed by lesson ID
- Video data is a simple `videos` object keyed by lesson ID with `{ id, title, source }`
- The `COURSE_DATA` constant contains all static course content (module metadata, lesson text, exercises, quiz questions)
- Error handling: API failures during personalization log to console and fall back to generic content; coach API failures show an inline error message in the chat
- No `localStorage` or `sessionStorage` — all persistence uses `window.storage` (the Claude.ai persistent storage API)
- No `<form>` tags — all interactions use `onClick` and `onChange` handlers
- No external npm packages

### Production context
- Split the single `.jsx` into a standard React app structure (components, hooks, utils)
- Replace all `window.storage` calls with database read/write functions
- Replace all `fetch("https://api.anthropic.com/...")` calls with `fetch("/api/personalize")` or `fetch("/api/coach")` pointing to the backend proxy
- Move `COURSE_DATA` to a shared module accessible by both frontend and proxy (proxy needs lesson content to construct personalization prompts)
- Add authentication middleware to the proxy endpoints
- Add rate limiting middleware to the proxy endpoints
- The system prompt text should live only in the proxy code, never in the frontend bundle
