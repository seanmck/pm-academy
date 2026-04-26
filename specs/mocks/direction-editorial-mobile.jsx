const elm = {
  paper: "#FBF7EE", paperDeep: "#F3ECDB", ink: "#1F1A14", inkSoft: "#5C4F40",
  inkMute: "#9A8B79", rule: "#D9CDB6", accent: "#A8412A",
  serif: "'Cormorant Garamond','Lora',serif", body: "'Lora',Georgia,serif",
  sans: "'DM Mono','IBM Plex Mono',monospace",
};

function EditorialMobileLesson() {
  return (
    <div style={{ background: elm.paper, color: elm.ink, fontFamily: elm.body, minHeight: "100%", paddingBottom: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", borderBottom: `0.5px solid ${elm.ink}`, fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: elm.inkSoft }}>
        <span>← Module I</span><span>PM Academy</span>
      </div>
      <div style={{ padding: "24px 20px 20px", borderBottom: `0.5px solid ${elm.ink}` }}>
        <div style={{ fontFamily: elm.sans, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: elm.accent, marginBottom: 8 }}>Module I · §ii · An essay on the work</div>
        <div style={{ fontFamily: elm.serif, fontSize: 96, fontStyle: "italic", lineHeight: 0.85, color: elm.accent, fontWeight: 500, letterSpacing: -3, marginBottom: 12 }}>ii.</div>
        <h1 style={{ fontFamily: elm.serif, fontSize: 38, lineHeight: 1, letterSpacing: -1, fontWeight: 500, margin: "0 0 12px", textWrap: "balance" }}>Outputs vs. Outcomes.</h1>
        <p style={{ fontStyle: "italic", fontSize: 16, lineHeight: 1.45, color: elm.inkSoft, margin: 0 }}>Shipping is not the goal. Why the most dangerous habit in PM is mistaking the artifact for the achievement.</p>
        <div style={{ marginTop: 14, fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: elm.inkMute }}>7 min read · <span style={{ color: elm.accent }}>tailored edition</span></div>
      </div>
      <article style={{ padding: "24px 20px 0" }}>
        <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 1em" }}>
          <span style={{ float: "left", fontFamily: elm.serif, fontSize: 64, fontStyle: "italic", lineHeight: 0.78, fontWeight: 600, color: elm.accent, paddingRight: 8, paddingTop: 6 }}>E</span>
          very product team you have ever worked on can tell you, with conviction, what it shipped last quarter. Far fewer can tell you what changed because of it. This is the gap between an output and an outcome, and the whole craft of PM lives inside it.
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 1em" }}>An output is the artifact: the feature, the redesign, the migration. An outcome is the change in the world the artifact was supposed to cause.</p>
        <aside style={{ background: elm.paperDeep, padding: "14px 16px", margin: "20px -8px", borderLeft: `2px solid ${elm.accent}` }}>
          <div style={{ fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: elm.accent, marginBottom: 4 }}>First read</div>
          <div style={{ fontStyle: "italic", fontSize: 14, lineHeight: 1.5, color: elm.inkSoft }}>Outputs ship. Outcomes change.</div>
        </aside>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 24, marginBottom: 10 }}>
          <span style={{ fontFamily: elm.serif, fontStyle: "italic", fontSize: 22, color: elm.accent }}>§</span>
          <h2 style={{ fontFamily: elm.serif, fontSize: 22, lineHeight: 1.05, fontStyle: "italic", fontWeight: 500, margin: 0 }}>The asymmetry of celebration</h2>
        </div>
        <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 1em" }}>Outputs lend themselves to celebration. They have a launch date. Outcomes arrive slowly, partially, often without anyone noticing.</p>
        <blockquote style={{ margin: "24px 0", padding: "14px 0", borderTop: `2px solid ${elm.ink}`, borderBottom: `0.5px solid ${elm.ink}` }}>
          <div style={{ fontFamily: elm.serif, fontSize: 24, lineHeight: 1.2, fontStyle: "italic", fontWeight: 500, textWrap: "balance" }}>"Treat 'we shipped it' as the start of the work, not the end of it."</div>
        </blockquote>
        <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 24px" }}>
          {["Pair every roadmap item with a single outcome sentence.","Separate the ship review from the impact review.","Maintain a public list of shipped work pending an outcome verdict."].map((t, i) => (
            <li key={i} style={{ position: "relative", paddingLeft: 36, marginBottom: 14, fontSize: 15, lineHeight: 1.6 }}>
              <span style={{ position: "absolute", left: 0, top: 0, fontFamily: elm.serif, fontStyle: "italic", fontSize: 20, color: elm.accent, fontWeight: 500 }}>{["i","ii","iii"][i]}</span>{t}
            </li>
          ))}
        </ol>
        <div style={{ marginTop: 24, padding: "18px 0", borderTop: `2px solid ${elm.ink}` }}>
          <div style={{ fontFamily: elm.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: elm.accent, marginBottom: 8 }}>✎ Exercise · ~15 min</div>
          <p style={{ fontStyle: "italic", fontSize: 15, lineHeight: 1.6, margin: "0 0 14px" }}>Pull up your last three shipped initiatives. Write the outcome sentence for each — then what actually happened.</p>
          <button style={{ width: "100%", fontFamily: elm.sans, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", background: elm.ink, color: elm.paper, border: "none", padding: "14px", cursor: "pointer" }}>Discuss with your tutor →</button>
        </div>
        <div style={{ marginTop: 20, padding: "14px 0", borderTop: `0.5px solid ${elm.rule}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
          <span style={{ fontStyle: "italic", color: elm.inkMute }}>Mark reviewed ✓</span>
          <span style={{ color: elm.accent, fontStyle: "italic" }}>Next · §iii →</span>
        </div>
      </article>
    </div>
  );
}

function EditorialMobileCourse() {
  const mods = [
    { i: "i", t: "The PM Role", d: "What product managers actually do.", done: 2, total: 3 },
    { i: "ii", t: "Discovery & Research", d: "Learning what users need.", done: 1, total: 3 },
    { i: "iii", t: "Prioritization", d: "Frameworks for saying no.", done: 0, total: 3 },
    { i: "iv", t: "Metrics & Outcomes", d: "Choosing the right north star.", done: 0, total: 3 },
    { i: "v", t: "Strategy & Roadmapping", d: "Connecting work to direction.", done: 0, total: 3 },
  ];
  return (
    <div style={{ background: elm.paper, color: elm.ink, fontFamily: elm.body, minHeight: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", borderBottom: `0.5px solid ${elm.ink}`, fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: elm.inkSoft }}>
        <span>← Curriculum</span><span>Course 01</span>
      </div>
      <div style={{ padding: "24px 20px", borderBottom: `0.5px solid ${elm.ink}`, textAlign: "center" }}>
        <div style={{ fontFamily: elm.sans, fontSize: 9, letterSpacing: 2.5, textTransform: "uppercase", color: elm.accent, marginBottom: 12 }}>Volume I · Foundations</div>
        <div style={{ fontFamily: elm.serif, fontSize: 140, fontStyle: "italic", lineHeight: 0.82, color: elm.accent, fontWeight: 500, letterSpacing: -6 }}>I</div>
        <h1 style={{ fontFamily: elm.serif, fontSize: 36, lineHeight: 1, letterSpacing: -1, fontWeight: 500, margin: "12px 0 10px", textWrap: "balance" }}>PM Fundamentals.</h1>
        <p style={{ fontStyle: "italic", fontSize: 15, lineHeight: 1.45, color: elm.inkSoft, margin: 0 }}>The five pillars of product management — from discovery to delivery.</p>
        <div style={{ marginTop: 16, fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: elm.inkMute }}>3 of 15 reviewed · ~5h</div>
        <div style={{ height: 2, background: elm.paperDeep, marginTop: 10, position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, width: "20%", background: elm.accent }} />
        </div>
      </div>
      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 16 }}>
          <span style={{ fontFamily: elm.sans, fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: elm.ink }}>§ Contents</span>
          <div style={{ flex: 1, height: 1, background: elm.ink }} />
        </div>
        {mods.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 14, padding: "16px 0", borderTop: i ? `0.5px dotted ${elm.rule}` : "none" }}>
            <div style={{ fontFamily: elm.serif, fontSize: 32, fontStyle: "italic", color: elm.accent, fontWeight: 500, width: 36, lineHeight: 0.9 }}>{m.i}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: elm.serif, fontSize: 18, fontWeight: 500, marginBottom: 2 }}>{m.t}</div>
              <div style={{ fontStyle: "italic", fontSize: 13, color: elm.inkSoft, lineHeight: 1.4, marginBottom: 6 }}>{m.d}</div>
              <div style={{ fontFamily: elm.sans, fontSize: 9, letterSpacing: 1.2, textTransform: "uppercase", color: m.done > 0 ? elm.accent : elm.inkMute }}>{m.done > 0 ? `${m.done} of ${m.total} read` : `${m.total} sections`}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.EditorialMobileLesson = EditorialMobileLesson;
window.EditorialMobileCourse = EditorialMobileCourse;
