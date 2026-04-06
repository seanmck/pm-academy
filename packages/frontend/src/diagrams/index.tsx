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
};
