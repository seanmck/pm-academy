// Direction 1: Editorial Refined
// The current paper aesthetic, but turned up. Bigger type, dropcaps, real
// magazine grid with column rules, full-bleed numbered TOC.

const ed = {
  paper: "#FBF7EE",
  paperDeep: "#F3ECDB",
  ink: "#1F1A14",
  inkSoft: "#5C4F40",
  inkMute: "#9A8B79",
  rule: "#D9CDB6",
  accent: "#A8412A", // deep editorial red
  accentSoft: "#E8C9BA",
  serif: "'Cormorant Garamond', 'Lora', serif",
  sans: "'DM Mono', 'IBM Plex Mono', ui-monospace, monospace",
  display: "'Cormorant Garamond', 'Lora', serif",
};

function EditorialCatalog({ data }) {
  const { COURSES } = data;
  return (
    <div style={{ background: ed.paper, color: ed.ink, padding: "56px 64px", fontFamily: ed.serif, minHeight: "100%" }}>
      {/* Masthead */}
      <div style={{ borderBottom: `2px solid ${ed.ink}`, paddingBottom: 12, marginBottom: 4, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: ed.inkSoft }}>
          PM Academy · The Curriculum
        </div>
        <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: ed.inkSoft }}>
          Tailored for {data.DOMAIN.toLowerCase()}
        </div>
      </div>
      <div style={{ borderBottom: `0.5px solid ${ed.ink}`, marginBottom: 32 }}>
        <h1 style={{ fontFamily: ed.display, fontSize: 116, fontWeight: 500, lineHeight: 0.95, letterSpacing: -3, margin: "12px 0 8px", fontStyle: "italic" }}>
          The Curriculum
        </h1>
        <div style={{ fontFamily: ed.serif, fontSize: 18, fontStyle: "italic", color: ed.inkSoft, marginBottom: 14 }}>
          Six courses on the craft of product management — fundamentals, case studies, and exercises.
        </div>
      </div>

      {/* Lede */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 40, marginBottom: 48 }}>
        <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: ed.accent, paddingTop: 4 }}>
          On the curriculum
        </div>
        <div>
          <p style={{ fontSize: 22, lineHeight: 1.4, margin: 0, color: ed.ink, textWrap: "pretty" }}>
            <span style={{ float: "left", fontFamily: ed.display, fontSize: 96, lineHeight: 0.78, fontWeight: 600, color: ed.accent, paddingRight: 10, paddingTop: 6, fontStyle: "italic" }}>
              T
            </span>
            he craft of product management is best learned in fragments — a customer interview here, a poorly-chosen metric there. The courses below put those fragments in order, from first principles through the work as it is actually practiced.
          </p>
        </div>
      </div>

      {/* Section header */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 20 }}>
        <div style={{ fontFamily: ed.sans, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: ed.ink }}>
          § Continue where you left off
        </div>
        <div style={{ flex: 1, height: 1, background: ed.ink }} />
        <div style={{ fontFamily: ed.sans, fontSize: 11, letterSpacing: 2, color: ed.inkMute }}>
          {COURSES.length} courses
        </div>
      </div>

      {/* Featured course — wide */}
      <FeaturedCourse course={COURSES[0]} />

      {/* Other courses — three-column with column rules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderTop: `0.5px solid ${ed.ink}`, marginTop: 40 }}>
        {COURSES.slice(1).map((c, i) => (
          <CourseColumn key={c.id} course={c} idx={i + 1} isLast={i === COURSES.length - 2} />
        ))}
      </div>
    </div>
  );
}

function FeaturedCourse({ course }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48, alignItems: "start" }}>
      <div>
        <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: ed.accent, marginBottom: 8 }}>
          Featured · {course.category}
        </div>
        <h2 style={{ fontFamily: ed.display, fontSize: 64, lineHeight: 0.95, letterSpacing: -1.5, fontWeight: 500, margin: "0 0 16px", textWrap: "balance" }}>
          {course.title}
        </h2>
        <div style={{ fontSize: 19, lineHeight: 1.5, color: ed.inkSoft, fontStyle: "italic", marginBottom: 20, columnCount: 2, columnGap: 24, columnRule: `0.5px solid ${ed.rule}`, textWrap: "pretty" }}>
          {course.description} A complete sequence for any PM moving into a new domain or sharpening their fundamentals.
        </div>
        <div style={{ display: "flex", gap: 24, fontFamily: ed.sans, fontSize: 11, letterSpacing: 1, color: ed.ink, textTransform: "uppercase", paddingTop: 16, borderTop: `0.5px solid ${ed.ink}` }}>
          <span><strong style={{ fontWeight: 600 }}>{course.modules.length}</strong> modules</span>
          <span><strong style={{ fontWeight: 600 }}>{course.modules.reduce((a, m) => a + m.lessons.length, 0)}</strong> lessons</span>
          <span><strong style={{ fontWeight: 600 }}>~{Math.round(course.estimatedMinutes / 60)}h</strong></span>
          <span style={{ marginLeft: "auto", color: ed.accent, fontStyle: "italic", textTransform: "none", letterSpacing: 0, fontFamily: ed.serif, fontSize: 14 }}>
            in progress →
          </span>
        </div>
      </div>

      {/* Inline TOC */}
      <div style={{ background: ed.paperDeep, padding: "28px 28px 24px", borderTop: `2px solid ${ed.ink}` }}>
        <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: ed.ink, marginBottom: 12 }}>
          Table of contents
        </div>
        {course.modules.map((m, i) => {
          const done = m.lessons.filter((l) => l.completed).length;
          return (
            <div key={m.id} style={{ display: "flex", alignItems: "baseline", padding: "10px 0", borderBottom: i < course.modules.length - 1 ? `0.5px dotted ${ed.rule}` : "none" }}>
              <div style={{ fontFamily: ed.display, fontSize: 24, fontStyle: "italic", color: ed.accent, width: 32 }}>
                {toRoman(m.id)}
              </div>
              <div style={{ flex: 1, fontFamily: ed.serif, fontSize: 17 }}>{m.title}</div>
              <div style={{ flex: 1, borderBottom: `0.5px dotted ${ed.rule}`, margin: "0 8px", transform: "translateY(-4px)" }} />
              <div style={{ fontFamily: ed.sans, fontSize: 10, color: ed.inkMute, letterSpacing: 1 }}>
                {done > 0 ? `${done}/${m.lessons.length}` : `${m.lessons.length} lessons`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CourseColumn({ course, idx, isLast }) {
  const isLastCol = (idx) % 3 === 0;
  return (
    <div style={{ padding: "20px 24px", borderRight: isLastCol ? "none" : `0.5px solid ${ed.rule}` }}>
      <div style={{ fontFamily: ed.sans, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: ed.inkMute, marginBottom: 6 }}>
        №&nbsp;{String(idx).padStart(2, "0")} · {course.category}
      </div>
      <h3 style={{ fontFamily: ed.display, fontSize: 28, lineHeight: 1.05, fontWeight: 500, margin: "0 0 8px", textWrap: "balance" }}>
        {course.title}
      </h3>
      <div style={{ fontSize: 14, lineHeight: 1.5, color: ed.inkSoft, fontStyle: "italic", marginBottom: 14 }}>
        {course.description}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: ed.sans, fontSize: 10, letterSpacing: 1, color: ed.inkMute, textTransform: "uppercase", borderTop: `0.5px solid ${ed.rule}`, paddingTop: 8 }}>
        <span>{course.difficulty}</span>
        <span>~{Math.round(course.estimatedMinutes / 60)}h</span>
      </div>
    </div>
  );
}

function EditorialCourse({ data }) {
  const course = data.COURSES[0];
  return (
    <div style={{ background: ed.paper, color: ed.ink, padding: "56px 64px", fontFamily: ed.serif, minHeight: "100%" }}>
      {/* Folio */}
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `0.5px solid ${ed.ink}`, paddingBottom: 8, marginBottom: 32, fontFamily: ed.sans, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: ed.inkSoft }}>
        <div>← Curriculum</div>
        <div>PM Academy</div>
        <div>Course 01</div>
      </div>

      {/* Big spread */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 56, marginBottom: 56 }}>
        <div>
          <div style={{ fontFamily: ed.sans, fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: ed.accent, marginBottom: 10 }}>
            Course One · Foundations
          </div>
          <div style={{ fontFamily: ed.display, fontSize: 220, lineHeight: 0.85, fontWeight: 500, color: ed.accent, fontStyle: "italic", letterSpacing: -8 }}>
            I
          </div>
          <div style={{ fontFamily: ed.sans, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: ed.inkMute, marginTop: 12 }}>
            Tailored for {data.DOMAIN.toLowerCase()} · Change
          </div>
        </div>
        <div>
          <h1 style={{ fontFamily: ed.display, fontSize: 88, lineHeight: 0.95, letterSpacing: -2, fontWeight: 500, margin: "0 0 24px", textWrap: "balance" }}>
            {course.title}
          </h1>
          <p style={{ fontSize: 22, lineHeight: 1.45, color: ed.inkSoft, fontStyle: "italic", margin: "0 0 28px", textWrap: "pretty" }}>
            {course.description}
          </p>

          {/* Progress strip */}
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 16, fontFamily: ed.sans, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: ed.ink, paddingTop: 16, borderTop: `2px solid ${ed.ink}` }}>
            <span>3 of 15 reviewed</span>
            <div style={{ position: "relative", height: 4, background: ed.paperDeep }}>
              <div style={{ position: "absolute", inset: 0, width: "20%", background: ed.accent }} />
            </div>
            <span style={{ color: ed.accent }}>Pick up at II.II</span>
          </div>
        </div>
      </div>

      {/* TOC as a real spread */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 28 }}>
        <div style={{ fontFamily: ed.sans, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: ed.ink }}>
          § Contents
        </div>
        <div style={{ flex: 1, height: 1, background: ed.ink }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
        {course.modules.map((m, i) => {
          const done = m.lessons.filter((l) => l.completed).length;
          const inProgress = done > 0 && done < m.lessons.length;
          return (
            <div key={m.id} style={{ borderTop: `0.5px solid ${ed.rule}`, paddingTop: 18, marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 10 }}>
                <div style={{ fontFamily: ed.display, fontSize: 56, fontStyle: "italic", color: ed.accent, lineHeight: 0.9, fontWeight: 500 }}>
                  {toRoman(m.id)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: ed.sans, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: ed.inkMute, marginBottom: 2 }}>
                    Module {moduleWord(i)}
                  </div>
                  <div style={{ fontFamily: ed.display, fontSize: 26, fontWeight: 500, lineHeight: 1.1, textWrap: "balance" }}>
                    {m.title}
                  </div>
                </div>
                {inProgress && (
                  <div style={{ fontFamily: ed.serif, fontSize: 13, fontStyle: "italic", color: ed.accent }}>
                    {done}/{m.lessons.length}
                  </div>
                )}
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.5, color: ed.inkSoft, fontStyle: "italic", marginBottom: 12, paddingLeft: 70 }}>
                {m.description}
              </div>
              <div style={{ paddingLeft: 70 }}>
                {m.lessons.map((l, li) => (
                  <div key={l.id} style={{ display: "flex", alignItems: "baseline", gap: 8, padding: "5px 0" }}>
                    <span style={{ fontFamily: ed.sans, fontSize: 10, color: ed.inkMute, width: 24, letterSpacing: 1 }}>
                      {toRoman(li + 1).toLowerCase()}.
                    </span>
                    <span style={{ flex: 1, fontFamily: ed.serif, fontSize: 14, color: l.completed ? ed.inkMute : ed.ink, textDecoration: l.completed ? "line-through" : "none", textDecorationColor: ed.inkMute }}>
                      {l.title}
                    </span>
                    <span style={{ flex: 1, borderBottom: `0.5px dotted ${ed.rule}`, margin: "0 8px", transform: "translateY(-4px)" }} />
                    <span style={{ fontFamily: ed.sans, fontSize: 10, color: ed.inkMute, letterSpacing: 1 }}>
                      {String((m.id - 1) * 8 + li * 3 + 1).padStart(3, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function toRoman(n) {
  const map = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return map[n] || String(n);
}
function moduleWord(i) {
  return ["one", "two", "three", "four", "five", "six"][i] || String(i + 1);
}

window.EditorialCatalog = EditorialCatalog;
window.EditorialCourse = EditorialCourse;
