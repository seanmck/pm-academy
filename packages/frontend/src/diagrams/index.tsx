import React from "react";

const MODULE_COLORS = {
  1: "#E07A5F",
  2: "#3D405B",
  3: "#81B29A",
  4: "#F2CC8F",
  5: "#6A85B6",
};

// 1-1: PM Venn Diagram
function Diagram1_1() {
  return (
    <svg width="100%" viewBox="0 0 500 400" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <circle cx="210" cy="180" r="110" fill="none" stroke="#E07A5F" strokeWidth="2" opacity="0.6" />
      <circle cx="290" cy="180" r="110" fill="none" stroke="#E07A5F" strokeWidth="2" opacity="0.6" />
      <circle cx="250" cy="260" r="110" fill="none" stroke="#E07A5F" strokeWidth="2" opacity="0.6" />
      <text x="160" y="140" fill="#E07A5F" fontSize="14" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">Business</text>
      <text x="340" y="140" fill="#E07A5F" fontSize="14" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">Technology</text>
      <text x="250" y="340" fill="#E07A5F" fontSize="14" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">UX</text>
      <text x="250" y="210" fill="white" fontSize="20" fontFamily="Playfair Display" fontWeight="700" textAnchor="middle">PM</text>
    </svg>
  );
}

// 1-2: PM Types Grid
function Diagram1_2() {
  const col = "#E07A5F";
  const boxW = 100;
  const boxH = 55;
  const gap = 12;
  const startX = 50;
  const startY = 50;

  const byStage = [
    { label: "Startup", sub: "Generalist" },
    { label: "Growth", sub: "Scaling" },
    { label: "Enterprise", sub: "Specialist" },
  ];
  const byFocus = [
    { label: "Growth", sub: "Funnels" },
    { label: "Platform", sub: "APIs" },
    { label: "Data", sub: "ML/Analytics" },
    { label: "Technical", sub: "Infra" },
  ];

  return (
    <svg width="100%" viewBox="0 0 520 310" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x={startX} y={35} fill="#888" fontSize="12" fontFamily="DM Sans" fontWeight="600" letterSpacing="1">BY STAGE</text>
      {byStage.map((item, i) => (
        <g key={i}>
          <rect x={startX + i * (boxW + gap)} y={startY} width={boxW} height={boxH} rx="8" fill="none" stroke={col} strokeWidth="1.5" opacity="0.7" />
          <text x={startX + i * (boxW + gap) + boxW / 2} y={startY + 25} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{item.label}</text>
          <text x={startX + i * (boxW + gap) + boxW / 2} y={startY + 42} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">{item.sub}</text>
        </g>
      ))}
      <text x={startX} y={140} fill="#888" fontSize="12" fontFamily="DM Sans" fontWeight="600" letterSpacing="1">BY FOCUS</text>
      {byFocus.map((item, i) => (
        <g key={i}>
          <rect x={startX + i * (boxW + gap)} y={155} width={boxW} height={boxH} rx="8" fill="none" stroke={col} strokeWidth="1.5" opacity="0.7" />
          <text x={startX + i * (boxW + gap) + boxW / 2} y={155 + 25} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{item.label}</text>
          <text x={startX + i * (boxW + gap) + boxW / 2} y={155 + 42} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">{item.sub}</text>
        </g>
      ))}
    </svg>
  );
}

// 1-3: PM Toolkit Lifecycle
function Diagram1_3() {
  const col = "#E07A5F";
  const cx = 250, cy = 180, r = 110;
  const steps = ["Discover", "Define", "Prioritize", "Measure"];
  const angles = [-90, 0, 90, 180]; // degrees

  return (
    <svg width="100%" viewBox="0 0 500 360" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth="1.5" opacity="0.3" />
      {/* Arrow arc */}
      <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 1} ${cy - r}`} fill="none" stroke={col} strokeWidth="2" opacity="0.5" markerEnd="url(#arrow1)" />
      <defs>
        <marker id="arrow1" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
          <path d="M0,0 L10,4 L0,8" fill={col} />
        </marker>
      </defs>
      {steps.map((step, i) => {
        const angle = (angles[i] * Math.PI) / 180;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={30} fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
            <text x={x} y={y + 4} fill="#eee" fontSize="11" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{step}</text>
          </g>
        );
      })}
      <text x={cx} y={cy + 5} fill={col} fontSize="12" fontFamily="DM Sans" fontWeight="600" textAnchor="middle" opacity="0.6">cycle</text>
    </svg>
  );
}

// 2-1: Risk Reduction Curve
function Diagram2_1() {
  const col = "#3D405B";
  const bright = "#8890b0";
  return (
    <svg width="100%" viewBox="0 0 500 320" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {/* Axes */}
      <line x1="60" y1="40" x2="60" y2="260" stroke="#444" strokeWidth="1" />
      <line x1="60" y1="260" x2="460" y2="260" stroke="#444" strokeWidth="1" />
      <text x="30" y="155" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle" transform="rotate(-90,30,155)">Risk</text>
      <text x="260" y="290" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle">Discovery Time</text>
      {/* Curve */}
      <path d="M 60 60 Q 150 70, 220 140 Q 290 210, 450 250" fill="none" stroke={bright} strokeWidth="2.5" />
      {/* Labels */}
      <text x="80" y="50" fill="#E07A5F" fontSize="11" fontFamily="DM Sans">High Risk</text>
      <text x="380" y="245" fill="#81B29A" fontSize="11" fontFamily="DM Sans">Low Risk</text>
    </svg>
  );
}

// 2-2: Interview Structure
function Diagram2_2() {
  const col = "#3D405B";
  const bright = "#8890b0";
  const segments = [
    { label: "Warm-up", dur: 5, color: "#E07A5F" },
    { label: "Context", dur: 15, color: "#F2CC8F" },
    { label: "Deep Dive", dur: 25, color: bright },
    { label: "Wrap-up", dur: 10, color: "#81B29A" },
    { label: "Buffer", dur: 5, color: "#6A85B6" },
  ];
  const totalDur = 60;
  const barX = 60, barY = 120, barW = 380, barH = 60;

  let offset = 0;
  return (
    <svg width="100%" viewBox="0 0 500 260" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="250" y="50" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Interview Structure (60 min)</text>
      {segments.map((seg, i) => {
        const w = (seg.dur / totalDur) * barW;
        const x = barX + offset;
        offset += w;
        return (
          <g key={i}>
            <rect x={x} y={barY} width={w} height={barH} fill={seg.color} opacity="0.7" rx={i === 0 ? 6 : i === segments.length - 1 ? 6 : 0} />
            <text x={x + w / 2} y={barY + 28} fill="white" fontSize="10" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{seg.label}</text>
            <text x={x + w / 2} y={barY + 45} fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="DM Sans" textAnchor="middle">{seg.dur}min</text>
          </g>
        );
      })}
    </svg>
  );
}

// 2-3: Triangulation Triangle
function Diagram2_3() {
  const bright = "#8890b0";
  const cx = 250, topY = 60, botY = 260;
  const leftX = 100, rightX = 400;

  return (
    <svg width="100%" viewBox="0 0 500 320" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <line x1={cx} y1={topY} x2={leftX} y2={botY} stroke={bright} strokeWidth="1.5" opacity="0.5" />
      <line x1={cx} y1={topY} x2={rightX} y2={botY} stroke={bright} strokeWidth="1.5" opacity="0.5" />
      <line x1={leftX} y1={botY} x2={rightX} y2={botY} stroke={bright} strokeWidth="1.5" opacity="0.5" />
      <circle cx={cx} cy={topY} r={8} fill={bright} />
      <circle cx={leftX} cy={botY} r={8} fill={bright} />
      <circle cx={rightX} cy={botY} r={8} fill={bright} />
      <text x={cx} y={topY - 18} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">Quantitative</text>
      <text x={leftX} y={botY + 25} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">Qualitative</text>
      <text x={rightX} y={botY + 25} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">Market Research</text>
      <text x={cx} y={175} fill={bright} fontSize="14" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle" opacity="0.6">Triangulate</text>
    </svg>
  );
}

// 3-1: Prioritization Traps
function Diagram3_1() {
  const col = "#81B29A";
  const traps = [
    { name: "HiPPO", desc: "Highest Paid Person's Opinion" },
    { name: "Recency Bias", desc: "Latest input dominates" },
    { name: "Squeaky Wheel", desc: "Loudest voice wins" },
    { name: "Sunk Cost", desc: "Past investment justifies more" },
  ];

  return (
    <svg width="100%" viewBox="0 0 500 280" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="250" y="40" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Prioritization Traps</text>
      {traps.map((trap, i) => {
        const x = 30 + (i % 2) * 230;
        const y = 65 + Math.floor(i / 2) * 100;
        return (
          <g key={i}>
            <rect x={x} y={y} width={210} height={80} rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" opacity="0.7" />
            <text x={x + 105} y={y + 32} fill="#eee" fontSize="14" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{trap.name}</text>
            <text x={x + 105} y={y + 52} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">{trap.desc}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 3-2: Value vs Effort 2x2
function Diagram3_2() {
  const col = "#81B29A";
  const cx = 250, cy = 170;
  const w = 180, h = 110;

  const quadrants = [
    { label: "Quick Wins", x: cx - w / 2, y: cy - h, bg: "rgba(129,178,154,0.15)" },
    { label: "Big Bets", x: cx + 10, y: cy - h, bg: "rgba(129,178,154,0.08)" },
    { label: "Fill-ins", x: cx - w / 2, y: cy + 10, bg: "rgba(129,178,154,0.05)" },
    { label: "Money Pit", x: cx + 10, y: cy + 10, bg: "rgba(224,122,95,0.1)" },
  ];

  return (
    <svg width="100%" viewBox="0 0 500 340" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {/* Axes */}
      <line x1={cx - w / 2 - 20} y1={cy} x2={cx + w / 2 + 30} y2={cy} stroke="#444" strokeWidth="1" />
      <line x1={cx} y1={cy - h - 10} x2={cx} y2={cy + h + 20} stroke="#444" strokeWidth="1" />
      <text x={cx - w / 2 - 30} y={cy - h / 2} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle" transform={`rotate(-90, ${cx - w / 2 - 30}, ${cy - h / 2})`}>Value</text>
      <text x={cx + w / 4} y={cy + h + 40} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Effort →</text>
      {quadrants.map((q, i) => (
        <g key={i}>
          <rect x={q.x} y={q.y} width={w / 2 + (i % 2 === 0 ? -10 : 0)} height={h} rx="6" fill={q.bg} />
          <text x={q.x + (i % 2 === 0 ? (w / 2 - 10) / 2 : w / 4)} y={q.y + h / 2 + 4} fill={i === 3 ? "#E07A5F" : col} fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{q.label}</text>
        </g>
      ))}
    </svg>
  );
}

// 3-3 / 5-2: Now/Next/Later Roadmap
function NowNextLaterDiagram({ color }: { color: string }) {
  const cols = [
    { label: "Now", opacity: 1 },
    { label: "Next", opacity: 0.6 },
    { label: "Later", opacity: 0.3 },
  ];
  const colW = 140, gap = 16, startX = 40, y = 60, h = 180;

  return (
    <svg width="100%" viewBox="0 0 500 290" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={startX + i * (colW + gap)} y={y} width={colW} height={h} rx="10" fill={color} opacity={c.opacity * 0.2} stroke={color} strokeWidth="1.5" strokeOpacity={c.opacity} />
          <text x={startX + i * (colW + gap) + colW / 2} y={y + 30} fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle" opacity={c.opacity}>{c.label}</text>
          {/* Placeholder items */}
          {[0, 1, 2].map((j) => (
            <rect key={j} x={startX + i * (colW + gap) + 16} y={y + 50 + j * 36} width={colW - 32} height={24} rx="4" fill="white" opacity={c.opacity * 0.08} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Diagram3_3() {
  return <NowNextLaterDiagram color="#81B29A" />;
}

// 4-1: Outputs vs Outcomes
function Diagram4_1() {
  const col = "#F2CC8F";
  return (
    <svg width="100%" viewBox="0 0 500 220" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <rect x="50" y="60" width="160" height="100" rx="12" fill="#1a1a2e" stroke={col} strokeWidth="1.5" opacity="0.7" />
      <text x="130" y="100" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Outputs</text>
      <text x="130" y="122" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle">What you ship</text>
      <text x="130" y="140" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Features, pages, fixes</text>
      {/* Arrow */}
      <line x1="220" y1="110" x2="280" y2="110" stroke={col} strokeWidth="2" markerEnd="url(#arrow4)" />
      <defs>
        <marker id="arrow4" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
          <path d="M0,0 L10,4 L0,8" fill={col} />
        </marker>
      </defs>
      <rect x="290" y="60" width="160" height="100" rx="12" fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x="370" y="100" fill={col} fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Outcomes</text>
      <text x="370" y="122" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle">What changes</text>
      <text x="370" y="140" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Behavior, metrics, impact</text>
    </svg>
  );
}

// 4-2: OKR Structure
function Diagram4_2() {
  const col = "#F2CC8F";
  return (
    <svg width="100%" viewBox="0 0 500 280" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {/* Objective */}
      <rect x="150" y="40" width="200" height="60" rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x="250" y="75" fill="#eee" fontSize="15" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Objective</text>
      {/* Lines */}
      {[0, 1, 2].map((i) => {
        const kx = 80 + i * 150;
        return (
          <g key={i}>
            <line x1="250" y1="100" x2={kx + 55} y2="160" stroke={col} strokeWidth="1" opacity="0.5" />
            <rect x={kx} y="160" width="110" height="55" rx="8" fill="#1a1a2e" stroke={col} strokeWidth="1.5" opacity="0.7" />
            <text x={kx + 55} y="192" fill={col} fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">KR {i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 4-3: North Star Metric
function Diagram4_3() {
  const col = "#F2CC8F";
  return (
    <svg width="100%" viewBox="0 0 500 300" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {/* Star */}
      <polygon points="250,30 258,60 290,60 264,78 274,110 250,90 226,110 236,78 210,60 242,60" fill={col} opacity="0.8" />
      <text x="250" y="140" fill="#eee" fontSize="14" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">North Star Metric</text>
      {/* Lines and input metrics */}
      {[0, 1, 2].map((i) => {
        const ix = 100 + i * 140;
        return (
          <g key={i}>
            <line x1="250" y1="150" x2={ix} y2="200" stroke={col} strokeWidth="1" opacity="0.4" />
            <circle cx={ix} cy="220" r="30" fill="#1a1a2e" stroke={col} strokeWidth="1.5" opacity="0.7" />
            <text x={ix} y="224" fill="#888" fontSize="11" fontFamily="DM Sans" fontWeight="500" textAnchor="middle">Input {i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

// 5-1: Strategy Choices
function Diagram5_1() {
  const col = "#6A85B6";
  const questions = [
    "What is our winning aspiration?",
    "Where will we play?",
    "How will we win?",
    "What capabilities do we need?",
  ];

  return (
    <svg width="100%" viewBox="0 0 500 320" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="250" y="40" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Strategy Choices</text>
      {questions.map((q, i) => (
        <g key={i}>
          <rect x="80" y={60 + i * 62} width="340" height="50" rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" opacity="0.7" />
          <text x="100" y={90 + i * 62} fill={col} fontSize="14" fontFamily="DM Sans" fontWeight="600">{i + 1}.</text>
          <text x="120" y={90 + i * 62} fill="#eee" fontSize="13" fontFamily="DM Sans">{q}</text>
        </g>
      ))}
    </svg>
  );
}

// 5-2: Now/Next/Later (reuse)
function Diagram5_2() {
  return <NowNextLaterDiagram color="#6A85B6" />;
}

// 5-3: Stakeholder Map 2x2
function Diagram5_3() {
  const col = "#6A85B6";
  const cx = 260, cy = 170;
  const halfW = 160, halfH = 100;

  const quadrants = [
    { label: "Keep Satisfied", x: cx - halfW, y: cy - halfH },
    { label: "Manage Closely", x: cx + 10, y: cy - halfH },
    { label: "Monitor", x: cx - halfW, y: cy + 10 },
    { label: "Keep Informed", x: cx + 10, y: cy + 10 },
  ];

  return (
    <svg width="100%" viewBox="0 0 520 340" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      {/* Axes */}
      <line x1={cx - halfW - 10} y1={cy} x2={cx + halfW + 20} y2={cy} stroke="#444" strokeWidth="1" />
      <line x1={cx} y1={cy - halfH - 20} x2={cx} y2={cy + halfH + 20} stroke="#444" strokeWidth="1" />
      <text x={cx - halfW - 20} y={cy} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle" transform={`rotate(-90, ${cx - halfW - 20}, ${cy})`}>Influence</text>
      <text x={cx + halfW / 2} y={cy + halfH + 40} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Interest →</text>
      {quadrants.map((q, i) => (
        <g key={i}>
          <rect x={q.x} y={q.y} width={halfW - 10} height={halfH - 10} rx="6" fill={col} opacity={i === 1 ? 0.2 : 0.07} />
          <text x={q.x + (halfW - 10) / 2} y={q.y + (halfH - 10) / 2 + 4} fill={i === 1 ? col : "#888"} fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{q.label}</text>
        </g>
      ))}
    </svg>
  );
}

// ms-pm-history:1-2 — Excel Timeline
function MsHistory1_2() {
  const col = "#5B8C5A";
  const events = [
    { year: "1983", label: "Odyssey kicks off" },
    { year: "1984", label: "Blumenthal joins" },
    { year: "1985", label: "Excel ships on Mac" },
    { year: "1986", label: "PM role formalized" },
  ];
  const startX = 60, endX = 460, y = 140;
  const segW = (endX - startX) / (events.length - 1);

  return (
    <svg width="100%" viewBox="0 0 520 260" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="260" y="40" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Birth of the Program Manager</text>
      <line x1={startX} y1={y} x2={endX} y2={y} stroke={col} strokeWidth="2" opacity="0.5" />
      {events.map((e, i) => {
        const x = startX + i * segW;
        const above = i % 2 === 0;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={6} fill={col} />
            <text x={x} y={above ? y - 30 : y + 45} fill="#eee" fontSize="13" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{e.year}</text>
            <text x={x} y={above ? y - 14 : y + 62} fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">{e.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ms-pm-history:2-1 — The Triad Model
function MsHistory2_1() {
  const col = "#E07A5F";
  const cx = 260, topY = 100, botY = 250;
  const leftX = 110, rightX = 410;

  return (
    <svg width="100%" viewBox="0 0 520 310" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="260" y="32" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">The Triad Model</text>
      <text x="260" y="52" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Three equal peer disciplines</text>
      {/* Triangle edges */}
      <line x1={cx} y1={topY} x2={leftX} y2={botY} stroke={col} strokeWidth="1.5" opacity="0.4" />
      <line x1={cx} y1={topY} x2={rightX} y2={botY} stroke={col} strokeWidth="1.5" opacity="0.4" />
      <line x1={leftX} y1={botY} x2={rightX} y2={botY} stroke={col} strokeWidth="1.5" opacity="0.4" />
      {/* Nodes */}
      <circle cx={cx} cy={topY} r={36} fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x={cx} y={topY - 5} fill={col} fontSize="13" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">PM</text>
      <text x={cx} y={topY + 12} fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">What & Why</text>
      <circle cx={leftX} cy={botY} r={36} fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x={leftX} y={botY - 5} fill={col} fontSize="13" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Dev</text>
      <text x={leftX} y={botY + 12} fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">How</text>
      <circle cx={rightX} cy={botY} r={36} fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x={rightX} y={botY - 5} fill={col} fontSize="13" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Test</text>
      <text x={rightX} y={botY + 12} fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">Quality</text>
    </svg>
  );
}

// ms-pm-history:4-2 — Combined Engineering: Triad → Two Disciplines
function MsHistory4_2() {
  const colOld = "#81B29A";
  const colNew = "#81B29A";
  const arrowCol = "#F2CC8F";

  return (
    <svg width="100%" viewBox="0 0 520 280" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="260" y="35" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">Combined Engineering (2014)</text>
      {/* Before */}
      <text x="130" y="70" fill="#888" fontSize="11" fontFamily="DM Sans" fontWeight="600" textAnchor="middle" letterSpacing="1">BEFORE</text>
      {["PM", "Dev", "Test"].map((role, i) => (
        <g key={i}>
          <rect x={50 + i * 60} y={85} width={50} height={50} rx="8" fill="#1a1a2e" stroke={colOld} strokeWidth="1.5" opacity={0.8} />
          <text x={75 + i * 60} y={115} fill="#eee" fontSize="12" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{role}</text>
        </g>
      ))}
      {/* Arrow */}
      <line x1="255" y1="110" x2="300" y2="110" stroke={arrowCol} strokeWidth="2" markerEnd="url(#arrowCE)" />
      <defs>
        <marker id="arrowCE" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
          <path d="M0,0 L10,4 L0,8" fill={arrowCol} />
        </marker>
      </defs>
      {/* After */}
      <text x="400" y="70" fill="#888" fontSize="11" fontFamily="DM Sans" fontWeight="600" textAnchor="middle" letterSpacing="1">AFTER</text>
      {["PM", "Engineering"].map((role, i) => {
        const width = i === 0 ? 65 : 100;
        const x = i === 0 ? 320 : 400;
        return (
          <g key={i}>
            <rect x={x} y={85} width={width} height={50} rx="8" fill="#1a1a2e" stroke={colNew} strokeWidth="1.5" />
            <text x={x + width / 2} y={115} fill="#eee" fontSize="12" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{role}</text>
          </g>
        );
      })}
      {/* Annotation */}
      <text x="260" y="175" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle">Developers own their own testing.</text>
      <text x="260" y="195" fill="#888" fontSize="12" fontFamily="DM Sans" textAnchor="middle">SDET role eliminated.</text>
    </svg>
  );
}

// ms-pm-history:1-3 — From Vision to Spec (cascade)
function MsHistory1_3() {
  const col = "#5B8C5A";
  const bg = "#1a1a2e";

  return (
    <svg width="100%" viewBox="0 0 520 340" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="260" y="35" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">
        From Vision to Spec
      </text>
      <text x="260" y="55" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">
        The PM's cascade: broad strategy narrows into a shared contract
      </text>

      {/* Vision Statement */}
      <rect x="160" y="75" width="200" height="46" rx="10" fill={bg} stroke={col} strokeWidth="1.5" />
      <text x="260" y="95" fill={col} fontSize="13" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Vision Statement</text>
      <text x="260" y="112" fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">Goals, customers, competitive landscape</text>

      {/* Arrow down */}
      <line x1="260" y1="121" x2="260" y2="148" stroke={col} strokeWidth="1.5" opacity="0.5" />
      <polygon points="254,145 260,155 266,145" fill={col} opacity="0.5" />

      {/* Functional Spec */}
      <rect x="120" y="158" width="280" height="46" rx="10" fill={bg} stroke={col} strokeWidth="2" />
      <text x="260" y="178" fill={col} fontSize="14" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Functional Specification</text>
      <text x="260" y="196" fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">Every dialog, menu, edge case — the PM's defining artifact</text>

      {/* Fan-out arrows */}
      <line x1="190" y1="204" x2="110" y2="248" stroke={col} strokeWidth="1.5" opacity="0.4" />
      <line x1="260" y1="204" x2="260" y2="248" stroke={col} strokeWidth="1.5" opacity="0.4" />
      <line x1="330" y1="204" x2="410" y2="248" stroke={col} strokeWidth="1.5" opacity="0.4" />

      {/* Consumer boxes */}
      {[
        { x: 40, label: "Engineering", sub: "Builds from spec" },
        { x: 195, label: "Test", sub: "Validates against spec" },
        { x: 345, label: "Marketing", sub: "Positions from spec" },
      ].map((item, i) => (
        <g key={i}>
          <rect x={item.x} y="252" width="130" height="46" rx="8" fill={bg} stroke={col} strokeWidth="1" opacity="0.7" />
          <text x={item.x + 65} y="272" fill="#eee" fontSize="12" fontFamily="DM Sans" fontWeight="600" textAnchor="middle">{item.label}</text>
          <text x={item.x + 65} y="289" fill="#888" fontSize="10" fontFamily="DM Sans" textAnchor="middle">{item.sub}</text>
        </g>
      ))}

      {/* Annotation */}
      <text x="260" y="330" fill="#666" fontSize="10" fontFamily="DM Sans" fontStyle="italic" textAnchor="middle">
        "Debate on paper, not in code — when changes are cheap."
      </text>
    </svg>
  );
}

// Reusable photo component for historical images
function HistoricalPhoto({
  src,
  alt,
  caption,
  credit,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
}) {
  return (
    <div
      style={{
        background: "#13132a",
        borderRadius: 14,
        padding: "16px 16px 12px",
        textAlign: "center",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxWidth: "100%",
          maxHeight: 320,
          borderRadius: 8,
          objectFit: "contain",
        }}
      />
      <p
        style={{
          color: "#ccc",
          fontSize: 13,
          fontFamily: "DM Sans, sans-serif",
          margin: "10px 0 2px",
        }}
      >
        {caption}
      </p>
      <p
        style={{
          color: "#666",
          fontSize: 10,
          fontFamily: "DM Sans, sans-serif",
          margin: 0,
        }}
      >
        {credit}
      </p>
    </div>
  );
}

// ms-pm-history:2-2 — Joel Spolsky
function MsHistory2_2() {
  return (
    <HistoricalPhoto
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Joel_spolsky_on_20_sept_2007.jpg/400px-Joel_spolsky_on_20_sept_2007.jpg"
      alt="Joel Spolsky in 2007"
      caption="Joel Spolsky, PM on the Excel team (1991–1994). His blog 'Joel on Software' spread Microsoft PM practices across the industry."
      credit="Photo: Wikimedia Commons, CC BY-SA 3.0"
    />
  );
}

// ms-pm-history:3-2 — Steven Sinofsky (Office PM leadership)
function MsHistory3_2() {
  return (
    <HistoricalPhoto
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/7_by_Steven_Sinofsky.jpg/400px-7_by_Steven_Sinofsky.jpg"
      alt="Steven Sinofsky at the Windows 7 launch"
      caption="Steven Sinofsky at the Windows 7 launch (2009). Before leading Windows, Sinofsky shaped PM culture as Group Program Manager and VP of Office, where his vision/spec cascade became the model for the discipline."
      credit="Photo: Wikimedia Commons, CC BY-SA 3.0"
    />
  );
}

// ms-pm-history:3-3 — Joe Belfiore (PM culture exemplar)
function MsHistory3_3() {
  return (
    <HistoricalPhoto
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Joe_Belfiore.jpg/400px-Joe_Belfiore.jpg"
      alt="Joe Belfiore presenting at MIX10"
      caption="Joe Belfiore at Microsoft's MIX10 conference (2010). At Microsoft since 1990, Belfiore introduced the Start Menu, Taskbar, and Explorer to Windows — and later led Windows Phone and Cortana."
      credit="Photo: Wikimedia Commons, CC BY 2.0"
    />
  );
}

// ms-pm-history:4-1 — Bill Gates deposition (antitrust era)
function MsHistory4_1() {
  return (
    <HistoricalPhoto
      src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Bill_Gates_-_United_States_v._Microsoft.jpg"
      alt="Bill Gates during the United States v. Microsoft deposition, 1998"
      caption="Bill Gates during his videotaped deposition in the United States v. Microsoft antitrust trial (1998). The trial marked a turning point for Microsoft's era of dominance."
      credit="Photo: U.S. Department of Justice, public domain"
    />
  );
}

// ms-pm-history:4-3 — Satya Nadella
function MsHistory4_3() {
  return (
    <HistoricalPhoto
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Satya_Nadella.jpg/400px-Satya_Nadella.jpg"
      alt="Satya Nadella at LeWeb 2013"
      caption="Satya Nadella at LeWeb 2013, two months before becoming Microsoft's third CEO. His 'growth mindset' transformation reshaped the PM role."
      credit="Photo: LeWeb / Wikimedia Commons, CC BY 2.0"
    />
  );
}

// ms-pm-history:5-2 — The 2023 Role Split
function MsHistory5_2() {
  const col = "#9B72AA";

  return (
    <svg width="100%" viewBox="0 0 520 280" style={{ background: "#13132a", borderRadius: 14, display: "block" }}>
      <text x="260" y="35" fill="#eee" fontSize="16" fontFamily="Playfair Display" fontWeight="600" textAnchor="middle">The 2023 Role Split</text>
      {/* Original role */}
      <rect x="180" y="55" width="160" height="50" rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x="260" y="85" fill={col} fontSize="14" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Program Manager</text>
      {/* Split lines */}
      <line x1="220" y1="105" x2="130" y2="150" stroke={col} strokeWidth="1.5" opacity="0.5" />
      <line x1="300" y1="105" x2="390" y2="150" stroke={col} strokeWidth="1.5" opacity="0.5" />
      {/* Product Manager */}
      <rect x="40" y="150" width="180" height="90" rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x="130" y="178" fill={col} fontSize="14" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Product Manager</text>
      <text x="130" y="198" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Strategy & Vision</text>
      <text x="130" y="215" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Customer Advocacy</text>
      <text x="130" y="232" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">The What & Why</text>
      {/* TPM */}
      <rect x="300" y="150" width="180" height="90" rx="10" fill="#1a1a2e" stroke={col} strokeWidth="1.5" />
      <text x="390" y="178" fill={col} fontSize="14" fontFamily="DM Sans" fontWeight="700" textAnchor="middle">Technical PM</text>
      <text x="390" y="198" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Execution & Coordination</text>
      <text x="390" y="215" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">Cross-team Dependencies</text>
      <text x="390" y="232" fill="#888" fontSize="11" fontFamily="DM Sans" textAnchor="middle">The How & When</text>
    </svg>
  );
}

export const DIAGRAMS: Record<string, React.FC> = {
  "pm-foundations:1-1": Diagram1_1,
  "pm-foundations:1-2": Diagram1_2,
  "pm-foundations:1-3": Diagram1_3,
  "pm-foundations:2-1": Diagram2_1,
  "pm-foundations:2-2": Diagram2_2,
  "pm-foundations:2-3": Diagram2_3,
  "pm-foundations:3-1": Diagram3_1,
  "pm-foundations:3-2": Diagram3_2,
  "pm-foundations:3-3": Diagram3_3,
  "pm-foundations:4-1": Diagram4_1,
  "pm-foundations:4-2": Diagram4_2,
  "pm-foundations:4-3": Diagram4_3,
  "pm-foundations:5-1": Diagram5_1,
  "pm-foundations:5-2": Diagram5_2,
  "pm-foundations:5-3": Diagram5_3,
  "ms-pm-history:1-2": MsHistory1_2,
  "ms-pm-history:1-3": MsHistory1_3,
  "ms-pm-history:2-1": MsHistory2_1,
  "ms-pm-history:2-2": MsHistory2_2,
  "ms-pm-history:3-2": MsHistory3_2,
  "ms-pm-history:3-3": MsHistory3_3,
  "ms-pm-history:4-1": MsHistory4_1,
  "ms-pm-history:4-2": MsHistory4_2,
  "ms-pm-history:4-3": MsHistory4_3,
  "ms-pm-history:5-2": MsHistory5_2,
};
