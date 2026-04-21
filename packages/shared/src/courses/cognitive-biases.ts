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
  estimatedMinutes: 150,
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
    {
      id: 3,
      title: "Biases in what you commit to",
      description:
        "The biases that pull you toward what you've already invested in — sunk cost, endowment, and the planning fallacy. These biases don't distort the evidence; they distort what you do with it.",
      color: "#6E7B9A",
      lessons: [
        {
          id: "cognitive-biases:3-1",
          moduleId: 3,
          title: "Sunk Cost Fallacy & Escalation of Commitment",
          summary:
            "The sunk cost fallacy keeps PMs invested in failing bets because stopping means admitting the prior investment was wasted — and escalation of commitment doubles that investment rather than accept the admission.",
          content: getContent("cognitive-biases:3-1"),
          exercise:
            "Pick a project in flight that you'd say is 'too far along to stop.' Now answer the zero-base question honestly: if this project didn't exist and you were deciding from scratch today, knowing everything you now know, would you start it? If the answer is no or close to no, what would need to be true for you to propose stopping it this week?",
        },
        {
          id: "cognitive-biases:3-2",
          moduleId: 3,
          title: "Endowment & IKEA Effects",
          summary:
            "The endowment effect makes you overvalue what you own; the IKEA effect makes you overvalue what you personally built. For PMs, the artifact you built and the artifact being critiqued are often the same artifact, and the bias makes you defend it reflexively.",
          content: getContent("cognitive-biases:3-2"),
          exercise:
            "Take your most recent significant spec or strategy doc and write a 'kill list' — the three things you'd cut if you were forced to by an external reviewer. Not 'things I might tweak' — things you'd actually remove. If you can't produce three, the IKEA effect is probably running.",
        },
        {
          id: "cognitive-biases:3-3",
          moduleId: 3,
          title: "Planning Fallacy & Optimism Bias",
          summary:
            "The planning fallacy is the tendency to underestimate time, cost, and risk even when your own experience says similar work took longer. For PMs, it's compounded by an organizational reward structure that pays for optimism at commit time and pays the cost for it at ship time.",
          content: getContent("cognitive-biases:3-3"),
          exercise:
            "Think of a recent estimate you made that proved too optimistic. Find three past projects of roughly similar shape and write down how long each actually took. Average them. How does that average compare to your original estimate — and how does it compare to what the work actually took?",
        },
      ],
      quiz: {
        moduleId: 3,
        questions: [
          {
            question:
              "A PM has been championing a platform migration for nine months. The original justification is weaker than it was at kickoff, two engineers have left, and a simpler alternative would ship in two months. Which question would be most useful in breaking the sunk-cost loop?",
            choices: [
              "How much more would we need to invest to finish the original plan?",
              "If this project didn't exist and we were deciding from scratch today, would we start it?",
              "What's the cost of switching to the simpler alternative?",
              "Who on the team still believes the original plan is the right one?",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A PM writes a detailed spec and defends every element of it in review, including features that reviewers are flagging as likely to go unused. Which bias best explains the pattern?",
            choices: [
              "Confirmation bias — the PM is weighting evidence that supports the spec",
              "Anchoring — the spec set a reference point for the conversation",
              "The IKEA effect — the PM overvalues the work because they personally built it",
              "Planning fallacy — the PM underestimated the effort to change direction",
            ],
            correctIndex: 2,
          },
          {
            question:
              "Which of the following is the most effective counter to the planning fallacy?",
            choices: [
              "Ask each team member for their most optimistic estimate and use the average",
              "Use reference-class forecasting: base the estimate on how long the last three similar projects actually took",
              "Add a 25% buffer to every estimate as standard practice",
              "Require the most senior engineer to sign off on the final estimate",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A PM re-estimates a slipping project and lands on a new date only two weeks later than the original. Within a month, that new date slips again. What is the most likely explanation?",
            choices: [
              "The new scope was under-specified when the re-estimate was made",
              "The re-estimate was produced by the same optimistic bias that produced the original estimate",
              "The team's velocity dropped after the first slip",
              "Re-estimates are always less accurate than original estimates",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "article",
          title: "The Sunk Cost Fallacy",
          author: "The Decision Lab",
          description:
            "A concise, well-sourced overview of sunk cost with examples across domains. Useful as a primer to share with team members who don't have time for a full book.",
          url: "https://thedecisionlab.com/biases/the-sunk-cost-fallacy",
        },
        {
          type: "article",
          title: "The 'IKEA Effect': When Labor Leads to Love",
          author: "Michael I. Norton, Daniel Mochon, Dan Ariely",
          description:
            "The original research paper that coined the IKEA effect — laboratory evidence that people value things more highly when they've assembled them themselves, even when the assembly is trivial.",
          url: "https://www.hbs.edu/faculty/Pages/item.aspx?num=41121",
        },
        {
          type: "book",
          title: "Superforecasting: The Art and Science of Prediction",
          author: "Philip Tetlock, Dan Gardner",
          description:
            "The practical guide to calibration and forecasting accuracy. Tetlock's work on what makes some forecasters consistently better than others is the single best antidote to the planning fallacy and overconfidence.",
          url: "https://www.amazon.com/Superforecasting-Science-Prediction-Philip-Tetlock/dp/0804136718",
        },
      ],
    },
    {
      id: 4,
      title: "Biases in how you judge outcomes and people",
      description:
        "The biases that distort how PMs make sense of results, other people's decisions, and their own level of confidence — overconfidence, hindsight and outcome bias, the fundamental attribution error, and the social biases of groupthink and conformity.",
      color: "#5B6A82",
      lessons: [
        {
          id: "cognitive-biases:4-1",
          moduleId: 4,
          title: "Overconfidence & the Illusion of Validity",
          summary:
            "Overconfidence is the gap between how confident you feel and how accurate you actually are — and for PMs, the subjective experience of rigor is one of its most reliable triggers, not a defense against it.",
          content: getContent("cognitive-biases:4-1"),
          exercise:
            "For a forecast you made recently (a launch date, an adoption number, a go/no-go call), write down your confidence at the time as a percentage. Then honestly rate what happened: did it land inside your range? If you make ten of these, how many should hit? If more than 20% miss, you are probably systematically overconfident — not on this forecast, but across your forecasts as a class.",
        },
        {
          id: "cognitive-biases:4-2",
          moduleId: 4,
          title: "Hindsight & Outcome Bias",
          summary:
            "Hindsight bias makes past events look inevitable once you know how they turned out, and outcome bias judges a decision by its result rather than by what was knowable at the time — together they corrupt postmortems and performance reviews.",
          content: getContent("cognitive-biases:4-2"),
          exercise:
            "Pick a recent product outcome — yours or a peer's. Before reading any postmortem notes, write down what you think the decision-maker should have done differently. Now check: is your answer something they could have known at the time, or something only obvious now that you know the result? If the latter, you've just demonstrated hindsight bias on yourself.",
        },
        {
          id: "cognitive-biases:4-3",
          moduleId: 4,
          title: "Fundamental Attribution Error",
          summary:
            "When other people make mistakes, PMs tend to explain it with who they are; when PMs make the same mistakes, they explain it with what was happening around them. That asymmetry is the fundamental attribution error, and it quietly distorts every cross-functional relationship.",
          content: getContent("cognitive-biases:4-3"),
          exercise:
            "Think of a recent situation where another team missed a commitment that affected you. Write down the explanation that occurred to you first (likely something about them — priorities, capability, communication). Now write three plausible situational explanations (load, dependencies, unclear handoff). How confident are you now that the first explanation was the right one?",
        },
        {
          id: "cognitive-biases:4-4",
          moduleId: 4,
          title: "Groupthink & Social Proof",
          summary:
            "Groupthink converges teams on bad decisions because dissent feels socially costly, and social proof uses what others think as a shortcut for what's true. Both fire hardest in rooms full of smart, agreeable people — which is exactly where PMs spend their time.",
          content: getContent("cognitive-biases:4-4"),
          exercise:
            "Think back to the last meeting where the room converged on a decision quickly. Write down the names of everyone who spoke, the names of everyone who didn't, and any disagreement that was raised and then dropped. If convergence happened without real argument, what would it cost you to go back to one of the silent participants afterward and ask what they actually thought?",
        },
      ],
      quiz: {
        moduleId: 4,
        questions: [
          {
            question:
              "A PM commits to a launch date with high confidence, stating \"I'm 95% sure we hit Q3.\" The launch slips to Q4. Over a year, 4 of her 10 similarly-confident commitments slip by a quarter or more. What does this suggest?",
            choices: [
              "The PM is making reasonable forecasts that occasionally go wrong",
              "The PM is systematically overconfident — her 95% confidence is not calibrated",
              "The PM should stop giving commitments with confidence levels",
              "The team she works with is consistently under-delivering",
            ],
            correctIndex: 1,
          },
          {
            question:
              "After a failed launch, an exec reviews the PM's original strategy doc and says \"it was obvious this wouldn't work.\" The doc was written 12 months earlier and was signed off by the same exec. Which bias is most likely at play?",
            choices: [
              "Confirmation bias — the exec is seeking evidence the launch was flawed",
              "Hindsight bias — the failure now makes the prior signal look obvious, even though it didn't at the time",
              "Fundamental attribution error — the exec is blaming the PM rather than circumstances",
              "Outcome bias — the exec is judging the decision by the result",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A PM's design partner misses a deadline. The PM immediately concludes \"she struggles with time management.\" A week later, the PM himself misses a deadline and says \"my director pulled me into three unplanned meetings.\" What's the asymmetry?",
            choices: [
              "Availability bias — the PM remembers his own meetings more vividly",
              "Confirmation bias — the PM already thought the designer was unreliable",
              "Fundamental attribution error — dispositional explanations for others, situational explanations for oneself",
              "Survivorship bias — the PM is comparing himself to a successful past self",
            ],
            correctIndex: 2,
          },
          {
            question:
              "Which of the following is the best structural defense against groupthink in a leadership review?",
            choices: [
              "Hold the meeting remotely so social pressure is reduced",
              "Have every participant write down their position privately before anyone speaks, and read silent positions out first",
              "Reduce the meeting size to only senior decision-makers",
              "Let the most senior person speak first to set the frame",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "The Signal and the Noise",
          author: "Nate Silver",
          description:
            "A practical treatment of forecasting and calibration across domains — politics, sports, weather, poker. The chapters on expert overconfidence are directly applicable to PM estimation and strategy.",
          url: "https://www.amazon.com/Signal-Noise-Many-Predictions-Fail-but/dp/0143125087",
        },
        {
          type: "article",
          title: "Victims of Groupthink",
          author: "Irving Janis",
          description:
            "Janis's foundational work defining groupthink — the eight symptoms and the policy-making failures (Bay of Pigs, Vietnam escalation) it produced. The terminology most modern writing on the topic still uses.",
          url: "https://en.wikipedia.org/wiki/Groupthink",
        },
        {
          type: "article",
          title: "The Fundamental Attribution Error",
          author: "The Decision Lab",
          description:
            "A short, accessible primer on attribution with clear examples of the dispositional-situational asymmetry. Useful for team training when cross-functional friction starts showing up in retros.",
          url: "https://thedecisionlab.com/biases/fundamental-attribution-error",
        },
      ],
    },
    {
      id: 5,
      title: "Debiasing: practices that actually work",
      description:
        "Process beats awareness. This module covers the four practices that reliably reduce bias in PM decision-making — premortems, kill criteria, structured disagreement, and decision journals — and how to fit them into a real PM's week without turning every decision into a ceremony.",
      color: "#4E5D75",
      lessons: [
        {
          id: "cognitive-biases:5-1",
          moduleId: 5,
          title: "Premortems",
          summary:
            "A premortem imagines a project has already failed and asks the team to work backwards from the failure to the causes. It is the single most effective debiasing practice PMs have access to, because it bypasses confirmation bias by changing the question being asked.",
          content: getContent("cognitive-biases:5-1"),
          exercise:
            "For a bet your team is about to make, run a five-minute solo premortem. Write the sentence \"It is six months from now and the project has failed. Here's what happened:\" and fill in the rest without editing. Read it back. If any of what you wrote is plausible enough to act on today, act on it.",
        },
        {
          id: "cognitive-biases:5-2",
          moduleId: 5,
          title: "Kill Criteria & Reference-Class Forecasting",
          summary:
            "Kill criteria commit you in advance to the conditions under which you'll stop; reference-class forecasting replaces gut estimates with distributions of past actuals. Both are debiasing moves that lock in judgment before the bias arrives.",
          content: getContent("cognitive-biases:5-2"),
          exercise:
            "Pick a project kicking off this quarter. Write three kill criteria — specific, measurable conditions under which you will stop the project. Share them with one stakeholder who has the authority to enforce them. If you can't bring yourself to share them, you haven't committed to them.",
        },
        {
          id: "cognitive-biases:5-3",
          moduleId: 5,
          title: "Structured Disagreement",
          summary:
            "Unstructured disagreement is dominated by status, confidence, and airtime — all of which correlate weakly with being right. Structured disagreement protocols (red teams, silent starts, devil's advocate roles) make dissent cheap and actionable rather than socially costly.",
          content: getContent("cognitive-biases:5-3"),
          exercise:
            "In your next significant decision meeting, run a silent start: give everyone three minutes to write their position, read the positions aloud in turn, and only then open the discussion. Compare how much new information surfaced to what you'd normally expect. Keep doing it if the answer is 'a lot.'",
        },
        {
          id: "cognitive-biases:5-4",
          moduleId: 5,
          title: "Decision Journals",
          summary:
            "A decision journal records what you decided, what you expected to happen, and why — at the time, before the outcome is known. It's the only reliable defense against hindsight bias because it captures the real state of your thinking before memory rewrites it.",
          content: getContent("cognitive-biases:5-4"),
          exercise:
            "Start a decision journal today. For the next five significant decisions you make, write three lines: the decision, the outcome you expect, and your confidence on a 1-10 scale. Don't read it back for three months. When you do, you'll see your calibration — and your past self's reasoning — more honestly than memory ever shows it.",
        },
      ],
      quiz: {
        moduleId: 5,
        questions: [
          {
            question:
              "Which of the following best describes why a premortem is more effective than asking \"what could go wrong?\"",
            choices: [
              "It takes less time to run than traditional risk analysis",
              "It reframes the question so System 2 engages on finding causes of a committed failure, bypassing confirmation bias",
              "It produces a more comprehensive list of risks",
              "It shifts responsibility for risks from the PM to the team",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A PM writes kill criteria at project kickoff, then quietly ignores them at the first checkpoint when the project misses them. What's the most likely cause?",
            choices: [
              "The kill criteria were poorly designed",
              "The same biases that kill criteria are meant to prevent were running at the checkpoint, and no one had authority to enforce the criteria",
              "The project was already close enough to succeeding that stopping didn't make sense",
              "Kill criteria don't work in most PM environments",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which of the following is the strongest form of structured disagreement?",
            choices: [
              "Naming one person as devil's advocate for each meeting",
              "A standing red team with a real mandate to find flaws, whose criticism is rewarded rather than tolerated",
              "Ending meetings with 'anyone want to push back?' to invite dissent",
              "Sending the proposal for async written comments before the meeting",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A PM reviews her year-end decisions and concludes she \"pretty much called them right.\" Why should this conclusion be treated with suspicion?",
            choices: [
              "Year-end reviews are always too retrospective to be useful",
              "Without a decision journal recording what she predicted at the time, hindsight bias has likely rewritten her memory of her actual predictions",
              "One year is too short a horizon for assessing decision quality",
              "Self-assessment is never reliable on its own",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "article",
          title: "How to Run a Pre-Mortem",
          author: "Gary Klein, Harvard Business Review",
          description:
            "The canonical reference on premortems — short, practical, and the single best piece to hand a skeptical team lead when introducing the practice.",
          url: "https://hbr.org/2007/09/performing-a-project-premortem",
        },
        {
          type: "article",
          title: "The Decision Journal Template",
          author: "Shane Parrish, Farnam Street",
          description:
            "A concrete template for running a decision journal, with commentary on why calibration matters and how to set one up in under ten minutes a week.",
          url: "https://fs.blog/decision-journal/",
        },
        {
          type: "book",
          title: "Thinking in Bets",
          author: "Annie Duke",
          description:
            "A former professional poker player's treatment of decision quality vs. outcome quality — the single best book on separating 'was the bet right?' from 'did we win?', which is the core skill of debiased judgment.",
          url: "https://www.amazon.com/Thinking-Bets-Making-Smarter-Decisions/dp/0735216355",
        },
        {
          type: "book",
          title: "How to Decide",
          author: "Annie Duke",
          description:
            "Duke's practical follow-up to Thinking in Bets, with concrete decision tools — decision trees, mental time travel, kill criteria. Closer to a workbook than a theory text.",
          url: "https://www.amazon.com/How-Decide-Simple-Tools-Making/dp/0593418484",
        },
      ],
    },
  ],
};
