// Mock data shaped like the real PM Academy course objects.
// Pulled from the actual course structure visible in the components.

const COURSES = [
  {
    id: "pm-fundamentals",
    title: "PM Fundamentals",
    category: "Foundations",
    difficulty: "beginner",
    description:
      "The five pillars of product management — from discovery to delivery. Tailored to your domain.",
    color: "#C4816E",
    estimatedMinutes: 320,
    modules: [
      {
        id: 1,
        title: "The PM Role",
        description: "What product managers actually do, and why the job is so hard to define.",
        lessons: [
          { id: "1-1", title: "Beyond the Venn Diagram", summary: "Why the famous tech/business/UX overlap is a useful lie.", completed: true },
          { id: "1-2", title: "Outputs vs. Outcomes", summary: "Shipping is not the goal. Impact is.", completed: true },
          { id: "1-3", title: "The PM Triad", summary: "How PM, design, and engineering actually share power.", completed: false },
        ],
      },
      {
        id: 2,
        title: "Discovery & Research",
        description: "How to learn what users actually need, before writing a single spec.",
        lessons: [
          { id: "2-1", title: "Customer interviews that don't lie", summary: "Mom Test methodology and what to ignore.", completed: true },
          { id: "2-2", title: "Reading behavioral data", summary: "Funnels, retention curves, and the stories they tell.", completed: false },
          { id: "2-3", title: "Synthesizing insights", summary: "Turning raw signal into a sharp problem statement.", completed: false },
        ],
      },
      {
        id: 3,
        title: "Prioritization",
        description: "Frameworks for saying no, and the art of what gets built next.",
        lessons: [
          { id: "3-1", title: "RICE, ICE, and the trap of scoring", summary: "Why frameworks are scaffolding, not answers.", completed: false },
          { id: "3-2", title: "Opportunity solution trees", summary: "Mapping bets from outcome to experiment.", completed: false },
          { id: "3-3", title: "The cost of context switching", summary: "Why 'just one more thing' is rarely free.", completed: false },
        ],
      },
      {
        id: 4,
        title: "Metrics & Outcomes",
        description: "Choosing the right north star, and resisting the wrong ones.",
        lessons: [
          { id: "4-1", title: "Leading vs. lagging indicators", summary: "What you measure before you can measure what matters.", completed: false },
          { id: "4-2", title: "Designing experiments", summary: "Hypothesis, baseline, and minimum detectable effect.", completed: false },
          { id: "4-3", title: "When the metric is the problem", summary: "Goodhart's law in the wild.", completed: false },
        ],
      },
      {
        id: 5,
        title: "Strategy & Roadmapping",
        description: "Connecting daily work to a coherent multi-quarter direction.",
        lessons: [
          { id: "5-1", title: "Strategy as a sequence of bets", summary: "Why a roadmap is not a Gantt chart.", completed: false },
          { id: "5-2", title: "The now / next / later horizon", summary: "Communicating uncertainty without losing trust.", completed: false },
          { id: "5-3", title: "Aligning across functions", summary: "Getting eng, design, GTM, and leadership to row together.", completed: false },
        ],
      },
    ],
    caseStudyTiers: [
      {
        id: "foundations",
        title: "Launch a discovery sprint at FinPay",
        prerequisiteModules: [1, 2],
        unlocked: true,
        completed: false,
      },
      {
        id: "intermediate",
        title: "Reprioritize the Q3 roadmap",
        prerequisiteModules: [1, 2, 3, 4],
        unlocked: false,
        completed: false,
      },
    ],
  },
  {
    id: "comms-stakeholders",
    title: "Communication & Stakeholders",
    category: "Craft",
    difficulty: "intermediate",
    description: "Writing, storytelling, and managing up — the soft skills that compound hardest.",
    color: "#7B7F8E",
    estimatedMinutes: 280,
  },
  {
    id: "gtm-launches",
    title: "GTM & Launches",
    category: "Delivery",
    difficulty: "intermediate",
    description: "From beta cohort to general availability without breaking trust.",
    color: "#8DAF96",
    estimatedMinutes: 240,
  },
  {
    id: "ms-pm-history",
    title: "A Brief History of PM at Microsoft",
    category: "Context",
    difficulty: "beginner",
    description: "How the program manager role evolved from Excel to Azure.",
    color: "#C4A860",
    estimatedMinutes: 180,
  },
  {
    id: "ai-product",
    title: "Building AI Products",
    category: "Craft",
    difficulty: "advanced",
    description: "Probabilistic systems, evals, and the new shape of the spec.",
    color: "#8295AD",
    estimatedMinutes: 360,
  },
  {
    id: "platform-pm",
    title: "Platform Product Management",
    category: "Specialization",
    difficulty: "advanced",
    description: "When your customer is another team, and your product is a contract.",
    color: "#A06B8E",
    estimatedMinutes: 300,
  },
];

const DOMAIN = "Cloud-native infrastructure";

window.PMA_DATA = { COURSES, DOMAIN };
