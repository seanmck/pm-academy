import type { Course } from "../types.js";
import { getContent } from "../generated/content.js";

export const COGNITIVE_BIASES: Course = {
  id: "cognitive-biases",
  title: "Cognitive Biases for Product Managers",
  description:
    "The mental shortcuts and systematic errors that distort PM decisions — and the practical techniques that counter them.",
  color: "#6E7B9A",
  category: "Decision-Making",
  order: 20,
  difficulty: "intermediate",
  estimatedMinutes: 60,
  tags: [
    "cognitive-biases",
    "decision-making",
    "discovery",
    "prioritization",
    "judgment",
  ],
  modules: [
    {
      id: 1,
      title: "Why biases are a PM problem",
      description:
        "What cognitive biases actually are, why PMs are especially exposed, and the dual-process mechanism underneath every bias in the rest of the course.",
      color: "#A8907D",
      lessons: [
        {
          id: "cognitive-biases:1-1",
          moduleId: 1,
          title: "What a Cognitive Bias Actually Is",
          summary:
            "A cognitive bias is a systematic, predictable deviation in judgment — not a moral failure, not ignorance of the facts. Knowing about biases doesn't protect you from them, which is why PMs need process, not just awareness.",
          content: getContent("cognitive-biases:1-1"),
          exercise:
            "Pick a recent decision of yours that didn't land the way you expected. Without looking at what went wrong, list the three strongest pieces of evidence you weighted when making it. Now list what you underweighted or ignored. Does a pattern emerge?",
        },
        {
          id: "cognitive-biases:1-2",
          moduleId: 1,
          title: "System 1 and System 2",
          summary:
            "Biases live in System 1 — the fast, automatic thinking that runs most of your day. System 2 can catch them, but only if you engage it on purpose, which PMs rarely do for the decisions that matter most.",
          content: getContent("cognitive-biases:1-2"),
          exercise:
            "For the next working day, notice three times you give someone a confident answer in under ten seconds. Write them down. At the end of the day, re-examine each one with deliberate analysis. How often did the System 1 answer hold up?",
        },
      ],
      quiz: {
        moduleId: 1,
        questions: [
          {
            question:
              "Which of the following best captures why reading about cognitive biases does not, on its own, make a PM less biased?",
            choices: [
              "Most bias research is out of date and doesn't apply to modern PM work",
              "Biases are produced by fast, automatic thinking that runs below the level of conscious awareness",
              "PMs who read about biases tend to overcorrect and become indecisive",
              "The named biases in textbooks aren't the ones that actually matter in industry",
            ],
            correctIndex: 1,
          },
          {
            question:
              "An exec asks a PM in a hallway whether a feature can ship by end of quarter. The PM says \"yeah, I think so\" within five seconds. Which of the following is the best description of what just happened?",
            choices: [
              "The PM made a System 2 judgment based on their expertise",
              "The PM produced a System 1 answer that feels like knowing but hasn't been checked by deliberate analysis",
              "The PM deferred the decision implicitly and will revisit it later",
              "Hallway answers are reliable because they cut through overthinking",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which of the following is NOT a reason PMs are especially exposed to cognitive biases?",
            choices: [
              "Most PM judgments are fast and made under time pressure",
              "The inputs PMs work with (customer signal, A/B data, competitive info) are ambiguous",
              "PMs usually have personal ego investment in the bets they're evaluating",
              "PMs are typically less intelligent than the engineers they work with",
            ],
            correctIndex: 3,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Thinking, Fast and Slow",
          author: "Daniel Kahneman",
          description:
            "The foundational text on cognitive bias and the System 1 / System 2 framework. Required reading for anyone serious about how judgment actually works.",
          url: "https://www.amazon.com/Thinking-Fast-Slow-Daniel-Kahneman/dp/0374533555",
        },
        {
          type: "book",
          title: "The Undoing Project",
          author: "Michael Lewis",
          description:
            "The story of Kahneman and Tversky's collaboration — the intellectual history of how modern bias research was built. More narrative-driven than Thinking, Fast and Slow; useful as an on-ramp.",
          url: "https://www.amazon.com/Undoing-Project-Friendship-Changed-Minds/dp/0393354776",
        },
        {
          type: "article",
          title: "List of Cognitive Biases",
          author: "Wikipedia",
          description:
            "A comprehensive reference of documented biases, organized by category. Useful for recognizing patterns beyond the ones covered in this course.",
          url: "https://en.wikipedia.org/wiki/List_of_cognitive_biases",
        },
      ],
    },
    {
      id: 2,
      title: "Biases in how you see evidence",
      description:
        "The biases that quietly distort the evidence PMs use to make decisions — confirmation, availability, survivorship, and anchoring.",
      color: "#8B96AD",
      lessons: [
        {
          id: "cognitive-biases:2-1",
          moduleId: 2,
          title: "Confirmation Bias",
          summary:
            "Confirmation bias weights evidence that supports what you already believe as signal, and evidence that contradicts it as noise — PMs hit it hardest in discovery synthesis and A/B test readouts.",
          content: getContent("cognitive-biases:2-1"),
          exercise:
            "Think of a recent decision where the data came in mixed and you went with your original plan anyway. Rewrite the synthesis leading with the disconfirming evidence first. Does the recommendation still hold?",
        },
        {
          id: "cognitive-biases:2-2",
          moduleId: 2,
          title: "Availability & Recency Bias",
          summary:
            "Availability bias makes the vivid feel representative, so PMs overweight recent incidents, loud customers, and exec anecdotes over the much larger body of quieter evidence.",
          content: getContent("cognitive-biases:2-2"),
          exercise:
            "Pull your last quarterly roadmap. For each top-priority item, write down the evidence that put it there. How much is count-based versus anecdote-based? Flag the items where an anecdote did more work than a data point.",
        },
        {
          id: "cognitive-biases:2-3",
          moduleId: 2,
          title: "Survivorship Bias",
          summary:
            "Survivorship bias draws lessons only from the winners because the losers are invisible — for PMs, it corrupts competitive research, win/loss analysis, and strategy decisions.",
          content: getContent("cognitive-biases:2-3"),
          exercise:
            "Name a strategic move your team is considering because a successful company has done it. Find two companies that tried the same move and failed. What's different about those companies — or are the differences post-hoc rationalizations that survivorship bias is inviting you to make?",
        },
        {
          id: "cognitive-biases:2-4",
          moduleId: 2,
          title: "Anchoring",
          summary:
            "Anchoring is the disproportionate pull of the first number or framing in any decision, and for PMs it silently shapes estimates, pricing, and stakeholder negotiations.",
          content: getContent("cognitive-biases:2-4"),
          exercise:
            "Think about a recent commitment you made — a date, a scope, a price. Trace back the first number that entered the conversation. How different is your final commitment from that first number, and how much of the adjustment was independent analysis versus just friction against the anchor?",
        },
      ],
      quiz: {
        moduleId: 2,
        questions: [
          {
            question:
              "A PM synthesizes 20 customer interviews and writes a deck leading with quotes that support her hypothesis. She includes the contradicting quotes, but buries them and frames them as \"edge cases.\" Which bias best describes this?",
            choices: [
              "Availability bias — the supportive quotes were more recent",
              "Confirmation bias — disconfirming evidence was weighted as noise",
              "Anchoring — the hypothesis set a reference point",
              "Survivorship bias — only successful users were interviewed",
            ],
            correctIndex: 1,
          },
          {
            question:
              "After a high-profile outage, a PM reprioritizes her roadmap to focus on reliability, even though historical ticket data shows reliability is not a top customer pain point. Which bias is most likely at play?",
            choices: [
              "Anchoring bias",
              "Survivorship bias",
              "Confirmation bias",
              "Availability bias",
            ],
            correctIndex: 3,
          },
          {
            question:
              "A PM studies three breakout companies in their category and concludes that their shared GTM moves are the cause of the breakout. What's the strongest critique of this reasoning?",
            choices: [
              "The sample is too small to be statistically significant",
              "The analysis ignores the companies that made the same moves and failed",
              "Breakout companies aren't relevant to earlier-stage products",
              "Correlation doesn't imply causation in any business analysis",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which of the following is the most effective way to reduce anchoring in team estimation?",
            choices: [
              "Have the most senior engineer give the first estimate so it carries authority",
              "Ask each person to write their estimate independently before anyone speaks",
              "Average everyone's estimate and use that as the baseline",
              "Start with an intentionally high estimate so later refinements come down",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Noise: A Flaw in Human Judgment",
          author: "Daniel Kahneman, Olivier Sibony, Cass Sunstein",
          description:
            "The companion to Thinking, Fast and Slow — focuses on variability in judgment (noise) rather than systematic skew (bias), and offers concrete debiasing protocols for organizations.",
          url: "https://www.amazon.com/Noise-Flaw-Human-Judgment-Kahneman/dp/0316451401",
        },
        {
          type: "article",
          title: "Mental Models: The Best Way to Make Intelligent Decisions",
          author: "Farnam Street",
          description:
            "Shane Parrish's widely-cited essay on mental models as a practical tool for better thinking — a useful counterpart to the bias literature because it frames what to reach for, not just what to avoid.",
          url: "https://fs.blog/mental-models/",
        },
        {
          type: "article",
          title: "How to Run a Pre-Mortem",
          author: "Gary Klein, Harvard Business Review",
          description:
            "Klein's classic HBR piece on pre-mortems — the technique of imagining a project has failed and working backwards to find why. The definitive antidote to confirmation-biased planning.",
          url: "https://hbr.org/2007/09/performing-a-project-premortem",
        },
      ],
    },
  ],
};
