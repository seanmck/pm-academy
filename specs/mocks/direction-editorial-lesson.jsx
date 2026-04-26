// Editorial Refined — Lesson screen
// A magazine-essay treatment of a single lesson. Designed to feel like a
// well-set article in a quarterly journal: deck, dropcap, drop quote,
// real margin notes, leader-dot exercise card.

const elv = {
  paper: "#FBF7EE",
  paperDeep: "#F3ECDB",
  ink: "#1F1A14",
  inkSoft: "#5C4F40",
  inkMute: "#9A8B79",
  rule: "#D9CDB6",
  accent: "#A8412A",
  accentSoft: "#E8C9BA",
  serif: "'Cormorant Garamond', 'Lora', serif",
  body: "'Lora', Georgia, serif",
  sans: "'DM Mono', 'IBM Plex Mono', ui-monospace, monospace",
  display: "'Cormorant Garamond', 'Lora', serif",
};

// A real lesson body, prose set with care.
const LESSON = {
  module: 1,
  moduleTitle: "The PM Role",
  index: 2,
  title: "Outputs vs. Outcomes",
  deck: "Shipping is not the goal. Why the most dangerous habit in product management is mistaking the artifact for the achievement — and how to retrain the team's eye.",
  reviewed: false,
  tailored: true,
  body: [
    { kind: "p", text: "Every product team you have ever worked on can tell you, with conviction, what it shipped last quarter. Far fewer can tell you what changed because of it. This is the gap between an output and an outcome, and the whole craft of product management lives inside it." },
    { kind: "p", text: "An output is the artifact: the feature, the redesign, the migration. It is concrete, attributable, and easy to celebrate. An outcome is the change in the world that the artifact was supposed to cause: a customer doing a thing they couldn't do before, a metric moving in a direction it was stuck against, a category of complaint quietly disappearing from the inbox." },
    { kind: "h", text: "The asymmetry of celebration" },
    { kind: "p", text: "Outputs lend themselves to celebration. They have a launch date. A demo. A press release. The Slack channel lights up. Outcomes, by contrast, arrive slowly, partially, and often without anyone noticing. By the time you can prove the outcome happened, the team has already moved on to the next output." },
    { kind: "p", text: "This asymmetry quietly shapes what teams choose to work on. Given two reasonable bets — one that ships in six weeks and one whose impact, if any, will be visible in six months — the team will pick the six-week bet most of the time, even when it is the worse bet on the merits." },
    { kind: "pullquote", text: "Treat ‘we shipped it’ as the start of the work, not the end of it." },
    { kind: "h", text: "What this looks like in practice" },
    { kind: "p", text: "The cure is not to stop shipping. It is to make outcomes legible — to give them the same calendar, the same rituals, the same audience as outputs. Three habits, in roughly increasing order of cost:" },
    { kind: "ol", items: [
      "Pair every roadmap item with a single outcome sentence — the change in customer behavior or business state that, if it doesn't happen, makes the work a failure regardless of whether it shipped.",
      "Separate the ship review from the impact review. Ship reviews are short and celebratory; impact reviews come weeks later and are honest about what moved and what didn't.",
      "Maintain a public list of shipped work that is still pending an outcome verdict. Most teams' lists are uncomfortably long. That discomfort is the point.",
    ]},
    { kind: "p", text: "None of this requires a tool, a framework, or a re-org. It requires the willingness to keep a question open after the demo is over. That, more than any methodology, is the habit that separates a product team from a feature factory." },
  ],
  exercise: "Pull up your last three shipped initiatives. For each one, write the outcome sentence — the single change in customer or business state that it was supposed to cause. Then, honestly, write what actually happened. Bring both lists to your next 1:1.",
  marginNotes: [
    { y: 12, label: "First read", text: "If you only remember one thing from this section: outputs ship, outcomes change." },
    { y: 50, label: "See also", text: "Module III, §i — RICE and the trap of scoring outputs as if they were outcomes." },
    { y: 78, label: "In the wild", text: "Atlassian's quarterly “What changed?” review is a good example of separating impact from ship." },
  ],
};

function EditorialLesson({ data }) {
  return (
    <div style={{ background: elv.paper, color: elv.ink, fontFamily: elv.body, minHeight: "100%" }}>
      {/* Folio */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 64px", borderBottom: `0.5px solid ${elv.ink}`, fontFamily: elv.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elv.inkSoft }}>
        <div>← PM Fundamentals · Module I</div>
        <div>PM Academy</div>
        <div>Section ii of vi</div>
      </div>

      {/* Header / deck */}
      <div style={{ padding: "48px 64px 32px", borderBottom: `0.5px solid ${elv.ink}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2.2fr", gap: 56, alignItems: "end" }}>
          <div>
            <div style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: elv.accent, marginBottom: 12 }}>
              Module I · Section ii
            </div>
            <div style={{ fontFamily: elv.display, fontSize: 200, lineHeight: 0.82, fontWeight: 500, color: elv.accent, fontStyle: "italic", letterSpacing: -8 }}>
              ii.
            </div>
            <div style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elv.inkMute, marginTop: 16 }}>
              Tailored for {data.DOMAIN.toLowerCase()}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elv.inkMute, marginBottom: 12 }}>
              On the work
            </div>
            <h1 style={{ fontFamily: elv.display, fontSize: 92, lineHeight: 0.92, letterSpacing: -2.5, fontWeight: 500, margin: "0 0 24px", textWrap: "balance" }}>
              {LESSON.title}.
            </h1>
            <p style={{ fontFamily: elv.body, fontSize: 22, lineHeight: 1.45, fontStyle: "italic", color: elv.inkSoft, margin: 0, textWrap: "pretty", maxWidth: 720 }}>
              {LESSON.deck}
            </p>
            <div style={{ display: "flex", gap: 18, marginTop: 24, fontFamily: elv.sans, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: elv.inkMute }}>
              <span>7 min read</span>
              <span>·</span>
              <span style={{ color: elv.accent }}>Tailored for {data.DOMAIN.toLowerCase()}</span>
              <span>·</span>
              <span>Last revised Mar '26</span>
            </div>
          </div>
        </div>
      </div>

      {/* Body — three-column-ish: margin / column / margin notes */}
      <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 240px", gap: 40, padding: "48px 64px 32px" }}>
        {/* Spine number */}
        <div style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elv.inkMute, writingMode: "vertical-rl", transform: "rotate(180deg)", paddingTop: 8 }}>
          The PM Academy / Module I / §ii
        </div>

        {/* Main column */}
        <article>
          {LESSON.body.map((b, i) => {
            if (b.kind === "p") {
              const isFirst = i === 0;
              return (
                <p key={i} style={{ fontSize: 18, lineHeight: 1.75, color: elv.ink, margin: "0 0 1.1em", textWrap: "pretty" }}>
                  {isFirst ? (
                    <>
                      <span style={{ float: "left", fontFamily: elv.display, fontSize: 96, lineHeight: 0.78, fontWeight: 600, color: elv.accent, paddingRight: 12, paddingTop: 8, fontStyle: "italic" }}>
                        {b.text[0]}
                      </span>
                      {b.text.slice(1)}
                    </>
                  ) : b.text}
                </p>
              );
            }
            if (b.kind === "h") {
              return (
                <div key={i} style={{ marginTop: 36, marginBottom: 14, display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span style={{ fontFamily: elv.display, fontStyle: "italic", fontSize: 28, fontWeight: 500, color: elv.accent }}>§</span>
                  <h2 style={{ fontFamily: elv.display, fontSize: 32, lineHeight: 1.05, fontWeight: 500, fontStyle: "italic", letterSpacing: -0.5, margin: 0, color: elv.ink }}>
                    {b.text}
                  </h2>
                </div>
              );
            }
            if (b.kind === "pullquote") {
              return (
                <blockquote key={i} style={{ margin: "32px 0", padding: "20px 0", borderTop: `2px solid ${elv.ink}`, borderBottom: `0.5px solid ${elv.ink}` }}>
                  <div style={{ fontFamily: elv.display, fontSize: 38, lineHeight: 1.15, fontStyle: "italic", fontWeight: 500, color: elv.ink, textWrap: "balance" }}>
                    “{b.text}”
                  </div>
                </blockquote>
              );
            }
            if (b.kind === "ol") {
              return (
                <ol key={i} style={{ listStyle: "none", padding: 0, margin: "8px 0 24px", counterReset: "ed-counter" }}>
                  {b.items.map((it, j) => (
                    <li key={j} style={{ position: "relative", paddingLeft: 56, marginBottom: 18, fontSize: 17, lineHeight: 1.7, color: elv.ink }}>
                      <span style={{
                        position: "absolute",
                        left: 0,
                        top: 4,
                        width: 40,
                        textAlign: "right",
                        fontFamily: elv.display,
                        fontStyle: "italic",
                        fontSize: 26,
                        fontWeight: 500,
                        color: elv.accent,
                        lineHeight: 1,
                      }}>
                        {["i", "ii", "iii", "iv", "v"][j]}
                      </span>
                      {it}
                    </li>
                  ))}
                </ol>
              );
            }
            return null;
          })}

          {/* Real-world example, set as a sidebar within the column */}
          <div style={{ background: elv.paperDeep, padding: "24px 28px", marginTop: 32, borderTop: `2px solid ${elv.ink}` }}>
            <div style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: elv.accent, marginBottom: 8 }}>
              In the wild · A note from Stripe
            </div>
            <div style={{ fontFamily: elv.display, fontSize: 24, fontStyle: "italic", fontWeight: 500, lineHeight: 1.2, marginBottom: 10 }}>
              The “did anyone notice?” review
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: elv.inkSoft, margin: 0 }}>
              Stripe's payments team runs a regular impact pass on every shipped feature. The single question on the wall: <em>did the customer behavior we predicted actually happen?</em> A surprising fraction of features answer no — and survive only because the team is willing to look.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: elv.inkMute, fontStyle: "italic", margin: "12px 0 0" }}>
              Takeaway · The honesty isn't expensive. The willingness to be honest is.
            </p>
          </div>

          {/* Exercise */}
          <div style={{ marginTop: 48, padding: "28px 0", borderTop: `2px solid ${elv.ink}`, borderBottom: `0.5px solid ${elv.ink}` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14 }}>
              <span style={{ fontFamily: elv.sans, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: elv.accent }}>
                ✎ Exercise
              </span>
              <div style={{ flex: 1, height: 1, borderBottom: `0.5px dotted ${elv.rule}` }} />
              <span style={{ fontFamily: elv.sans, fontSize: 10, letterSpacing: 1.5, color: elv.inkMute, textTransform: "uppercase" }}>
                ~15 min · Discuss with your tutor
              </span>
            </div>
            <p style={{ fontFamily: elv.body, fontSize: 17, lineHeight: 1.7, color: elv.ink, margin: 0, fontStyle: "italic" }}>
              {LESSON.exercise}
            </p>
            <div style={{ display: "flex", gap: 24, marginTop: 18 }}>
              <button style={{ fontFamily: elv.sans, fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", background: elv.ink, color: elv.paper, border: "none", padding: "12px 22px", cursor: "pointer" }}>
                Discuss with your tutor →
              </button>
              <button style={{ fontFamily: elv.sans, fontSize: 11, letterSpacing: 1.8, textTransform: "uppercase", background: "transparent", color: elv.ink, border: `0.5px solid ${elv.ink}`, padding: "12px 22px", cursor: "pointer" }}>
                Save for later
              </button>
            </div>
          </div>

          {/* Footer rail — mark as reviewed + next */}
          <div style={{ marginTop: 36, paddingTop: 18, borderTop: `0.5px solid ${elv.rule}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button style={{ fontFamily: elv.body, fontSize: 15, fontStyle: "italic", color: elv.inkSoft, background: "transparent", border: `0.5px solid ${elv.rule}`, padding: "10px 18px", cursor: "pointer", borderRadius: 2 }}>
              Mark as reviewed ✓
            </button>
            <div style={{ fontFamily: elv.body, fontSize: 16, color: elv.accent, fontStyle: "italic" }}>
              Next · §iii. The PM Triad →
            </div>
          </div>
        </article>

        {/* Margin notes column */}
        <aside style={{ position: "relative", borderLeft: `0.5px solid ${elv.rule}`, paddingLeft: 24, paddingTop: 8 }}>
          {LESSON.marginNotes.map((n, i) => (
            <div key={i} style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: elv.sans, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: elv.accent, marginBottom: 6 }}>
                {n.label}
              </div>
              <div style={{ fontFamily: elv.body, fontSize: 14, fontStyle: "italic", lineHeight: 1.55, color: elv.inkSoft, textWrap: "pretty" }}>
                {n.text}
              </div>
            </div>
          ))}

          {/* Recommended viewing card */}
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: `0.5px solid ${elv.rule}` }}>
            <div style={{ fontFamily: elv.sans, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: elv.accent, marginBottom: 8 }}>
              ▸ Recommended viewing
            </div>
            <div style={{ background: elv.paperDeep, padding: 14, position: "relative" }}>
              <div style={{ background: elv.ink, height: 92, marginBottom: 10, position: "relative", display: "grid", placeItems: "center" }}>
                <div style={{ width: 0, height: 0, borderLeft: `14px solid ${elv.paper}`, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", marginLeft: 4 }} />
              </div>
              <div style={{ fontFamily: elv.display, fontSize: 17, fontWeight: 500, lineHeight: 1.2, marginBottom: 4 }}>
                Outcomes over outputs
              </div>
              <div style={{ fontFamily: elv.body, fontSize: 12, fontStyle: "italic", color: elv.inkMute }}>
                Joshua Seiden · Product School · 14 min
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Final colophon strip */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 64px 24px", fontFamily: elv.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elv.inkMute }}>
        <span>PM Academy</span>
        <span>· · ·</span>
        <span>End of section</span>
      </div>
    </div>
  );
}

window.EditorialLesson = EditorialLesson;
