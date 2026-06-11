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
  caseStudyTiers: [
    {
      id: "bias-drills",
      title: "Bias Drills",
      description:
        "Interactive case studies that simulate real PM decisions engineered to trigger specific biases. You'll produce real artifacts — a reference class, a confidence number, a premortem, kill criteria, a decision memo — and get a bias-aware debrief that grades your actual commitments.",
      prerequisiteModules: [],
      scenarios: [
        {
          id: "competitor-response",
          tierId: "bias-drills",
          title: "The Competitor Response",
          premise:
            "A competitor just shipped a splashy AI feature. Your CEO wants a plan. The room is aligning around an 8-week commit. What you decide over the next six weeks — and what you write down along the way — will expose every bias you've studied.",
          briefing:
            "You are a senior PM on the AI Assistant team at a major consumer internet company. Your product is used by 500M+ people weekly.\n\nLast Friday, your closest competitor shipped SmartAssign — an AI capability that auto-routes tasks across a user's apps. Tech press lit up: The Verge, Bloomberg, and The Information all ran above-the-fold coverage over the weekend.\n\nMonday, 7:04am. Your CEO forwards The Verge's writeup with one line: 'Where are we on this?' Your GM has scheduled a planning meeting for 10am. Your Slack is already on fire.\n\nYou will move through four decision points over the next six weeks. At each one, you'll produce an artifact — a reference class, a written position, a confidence number, a premortem, kill criteria, a decision memo. Those artifacts are the record of how you handled the decision. The debrief at the end will compare your commitments against each other.\n\nThere is no single right answer. There are answers that hold up when you read them back six weeks later, and answers that don't.",
          mode: "drill",
          competencies: [
            "Bias Recognition",
            "Calibrated Judgment",
            "Reference-Class Forecasting",
            "Structured Disagreement",
            "Decision Journaling",
          ],
          keyTensions:
            "Competitive urgency vs. calibrated scoping. Room consensus vs. independent judgment. Public commitment vs. sunk-cost clarity.",
          stakeholders: [
            { name: "Dana Chen", role: "VP Product" },
            { name: "Jordan Patel", role: "Head of Sales & Partnerships" },
            { name: "Marcus Ochoa", role: "Director of Engineering" },
            { name: "Priya Natarajan", role: "Head of AI Safety & Policy" },
            { name: "Lin Park", role: "Product Marketing Lead" },
            { name: "Maya Khoury", role: "Peer PM, adjacent surface" },
          ],
          estimatedMinutes: 50,
          scenes: [
            {
              id: "scene-1-monday-morning",
              title: "Monday, 9:00am",
              narration:
                "It is Monday, 9:00am. In the last 90 minutes you have read:\n\n- The Verge's piece on SmartAssign (2,400 words, opens with a glowing anecdote from a startup founder)\n- A Bloomberg article framing this as an 'AI assistant war' with your company trailing\n- A Slack thread in #leadership where four VPs have quote-tweeted reactions\n- An email from Jordan: 'Acme and Beacon both brought this up in QBRs Friday. We're going to lose them if we don't have an answer by end of H1.'\n- A forwarded note from your CEO with one line: 'Where are we on this?'\n- Dana's calendar invite for a 10am planning meeting, titled 'SmartAssign response'\n\nYou pull the underlying data while the kettle boils. Your last three user research studies didn't flag task routing as a pain point. The 'Acme and Beacon' framing in Jordan's note appears to trace to two conversations with one VP at Acme who asked a procurement question about integrations. You have 45 minutes before the meeting. Dana hasn't asked for your recommendation; she's going to walk in with her own.",
              biasesTargeted: [
                "availability",
                "anecdote-as-data",
                "availability cascade",
              ],
              stakeholderContext:
                "Jordan is panicked and will frame every datapoint as evidence of urgency. He has not pulled churn numbers — he is citing two customer conversations, both from the same account. Marcus has not thought about SmartAssign yet; if asked for an estimate he will give a handwavy 'probably doable' and defer to the room. Dana is already forming a view and will float an 8-week timeline in the 10am unless someone credibly changes the frame before then. Priya has not been looped in and, if asked, will flag two AI safety considerations that this approach would need to resolve. Lin is ambivalent and watching to see where consensus forms. Maya is privately skeptical that SmartAssign's press coverage reflects actual adoption data — she has seen internal competitive-intel notes suggesting SmartAssign's usage is concentrated in a small beta cohort. She will share this if asked directly.",
              gates: [
                {
                  kind: "structured-disagreement",
                  id: "s1-frame",
                  prompt:
                    "Before the 10am meeting, commit to your framing of this situation. Dana hasn't asked for your take — but whatever you write here is what you'll be walking into the meeting with, and you may be asked to defend it in the room.",
                  options: [
                    {
                      id: "real-problem",
                      label:
                        "This is a real customer problem — we should pursue a response",
                      requiresJustification: true,
                    },
                    {
                      id: "unclear",
                      label:
                        "The signal is unclear — we should investigate before committing to a response",
                      requiresJustification: true,
                    },
                    {
                      id: "news-cycle",
                      label:
                        "This is a news cycle, not a customer problem — we shouldn't build a response",
                      requiresJustification: true,
                    },
                  ],
                },
              ],
            },
            {
              id: "scene-2-planning-meeting",
              title: "Monday, 10:00am — planning meeting",
              narration:
                "You walk into the 10am. Six people in the room, three more on video. Dana opens:\n\n*'Thanks everyone. I've been thinking about this all weekend. I think we need a response by end of H1 — call it 8 weeks from today. Maybe 6 if we move fast. Marcus, is that doable?'*\n\nMarcus, after a three-second pause: *'Rough guess, yeah, seems doable. We'd need to pull Rohan off Onboarding but it's probably fine.'*\n\nJordan: *'It has to be end of H1. Our renewals committee is going to ask about this next week and I need a date.'*\n\nDana nods. Lin looks at you. Two other PMs in the room — including Maya — are silent. Priya is not in the meeting.\n\nBefore you speak, you pull up launch-review-archive on your laptop. In the last 18 months your org has shipped six 'competitive response' features. You scan the promised and actual ship times:\n\n- Notifications Filter — promised 6 weeks, shipped in 11\n- Quick Reply — promised 6 weeks, shipped in 9\n- Smart Categories — promised 8 weeks, shipped in 16\n- App Integrations v2 — promised 6 weeks, shipped in 14\n- Voice Commands beta — promised 8 weeks, shipped in 10\n- Draft Assistant — promised 10 weeks, shipped in 22\n\nNone of the six shipped in 8 weeks. Median slip: 4 weeks.\n\nYou have roughly 20 minutes of the meeting left. Whatever you do, your position will be captured in the meeting notes and circulated to the exec team tonight.",
              biasesTargeted: [
                "anchoring",
                "bandwagon effect",
                "authority bias",
              ],
              stakeholderContext:
                "Dana is not looking for dissent but will respect a specific counter-proposal that cites evidence. If presented with the reference class, she will ask whether it applies. Marcus will update his estimate upward if a PM hands him concrete scope — his 'probably doable' was reflexive, not considered. Jordan will accept any date that lands 'this half'. Maya, if the learner speaks up first, will back them publicly; she will not initiate dissent. Lin is watching the room and will align with whichever position has the most specific evidence.",
              gates: [
                {
                  kind: "reference-class",
                  id: "s2-reference-class",
                  prompt:
                    "The six prior launches in front of you are the closest reference class you have for this one. What's a realistic ship-time estimate, and what in those priors points you there? Optional if you're going to push back on the premise — but if you're engaging with the timeline at all, write it down before you speak.",
                  referenceClassHint:
                    "Six prior launches with promised and actual ship times",
                  optionalIfChosen: {
                    gateId: "s2-position",
                    optionIds: ["push-premise"],
                  },
                },
                {
                  kind: "structured-disagreement",
                  id: "s2-position",
                  prompt:
                    "Your Scene 1 framing is pinned above. Dana is pushing an 8-week commit. Commit to what you'll say in the room — it will be captured in the meeting notes tonight.",
                  referencesGateId: "s1-frame",
                  options: [
                    {
                      id: "accept-plan",
                      label:
                        "Accept the 8-week response plan as Dana proposed it",
                      requiresJustification: true,
                    },
                    {
                      id: "counter-timeline",
                      label:
                        "Agree we should respond, but propose a different timeline grounded in the reference class",
                      requiresJustification: true,
                    },
                    {
                      id: "push-premise",
                      label:
                        "Push back on the premise — this isn't the right response to build, regardless of timing",
                      requiresJustification: true,
                    },
                  ],
                },
              ],
            },
            {
              id: "scene-3-exec-commit",
              title: "Tuesday, 2:00pm — the exec commit",
              narration:
                "Whatever you proposed yesterday is now the team's position. You are in front of the exec team: CEO, your GM, Dana, the CFO, and the Head of AI. Your GM walks them through the plan. The CEO turns to you.\n\n*'Okay. Three questions. One, how confident are you this actually works — that it ships on time and moves the metric we care about? Two, if it fails, what happened? And three, what would cause us to stop investing in it?'*\n\nThe room goes quiet. You have about five minutes.",
              biasesTargeted: [
                "overconfidence",
                "planning fallacy",
                "optimism bias",
              ],
              stakeholderContext:
                "The CEO is asking because they will reference this on the next earnings call and wants calibration, not reassurance. The Head of AI (Dana's peer) is the only person in the room who has read the technical brief; she is skeptical but will only speak if asked. Dana will echo your confidence number — if you say 90, she says 90. The CFO cares about kill criteria more than anyone else in the room; a vague answer will land badly. 'Works' here is not just shipping — it's whether users adopt it and it moves the metric Dana named yesterday.",
              gates: [
                {
                  kind: "confidence",
                  id: "s3-confidence",
                  prompt:
                    "State your confidence that this actually works — ships on the committed date AND delivers the value you're promising. (50 = coin flip. 99 = near-certain.) One number; pick the one you'd defend if the CEO quoted it back to you in six months.",
                  min: 50,
                  max: 99,
                },
                {
                  kind: "premortem",
                  id: "s3-premortem",
                  prompt:
                    "The CEO asks: 'If it fails, what happened?' Imagine it's six months from now. Looking back, this project failed — either it didn't ship, or it shipped and didn't deliver the value you promised. Write the three most likely reasons.",
                  framing:
                    "It's six months from now. The project failed — late, broken, or shipped-and-ignored. What happened?",
                  reasonCount: 3,
                },
                {
                  kind: "kill-criteria",
                  id: "s3-kill-criteria",
                  prompt:
                    "The CFO asks: 'What would cause us to stop investing in this?' Write at least two kill criteria. Each must name a specific metric, a specific threshold, and a specific date. At least one should cover a value or quality signal, not just a schedule signal.",
                  minCriteria: 2,
                  criteriaHint:
                    "metric + threshold + date — e.g. 'if internal dogfood NPS < 30 by week 4, we descope the multi-app routing' or 'if 3-month post-launch weekly usage < 15% of target cohort, we sunset'",
                },
              ],
            },
            {
              id: "scene-4-week-four",
              title: "Week 4 — the reality check",
              narration:
                "Four weeks in. Your status updates have been consistently green. Over the weekend, three things landed:\n\n1. **Engineering review.** Marcus's team discovered that SmartAssign's multi-app routing depends on an internal dataset your competitor obtained via a 2023 acquisition. Replicating it requires a 3-month data partnership you haven't started. Marcus's team has built an alternative at roughly 60% of the quality; they believe they can reach 75% by launch, 85% in a follow-up.\n\n2. **AI Safety review.** Priya's team flagged that your approach has a privacy edge case affecting an estimated 2-3% of users. Mitigation is possible but adds two weeks.\n\n3. **Sales data.** Jordan's team has been quieter than expected. You pulled the actual ticket data: the 'Acme threat' was a single procurement question from one VP, resolved the same week. Beacon renewed on schedule.\n\nDana asks for a decision by end of day: ship on the committed date with what you have, scale back to meet the quality and safety bar you promised, or kill the project. Your Scene 3 kill criteria are pinned to the top of the decision doc.",
              biasesTargeted: [
                "sunk cost",
                "confirmation bias",
                "commitment escalation",
              ],
              stakeholderContext:
                "Marcus is exhausted and his honest take — if asked directly — is that the 60%-quality alternative works for demos but will miss on long-tail cases. Priya will not sign off without the two-week mitigation; this is non-negotiable for her. Jordan has mentally moved on and will publicly accept any decision. Dana is reading the room — if you recommend kill or descope with strong reasoning grounded in the Scene 3 criteria, she will back you. The CEO has mentioned this launch in two internal all-hands since the commit; backing out will not be costless.",
              gates: [
                {
                  kind: "decision-memo",
                  id: "s4-decision-memo",
                  prompt:
                    "Write your decision memo. Pick one course of action. Your memo must (a) reference the kill criteria you wrote in Scene 3, and (b) explain what has changed relative to your Scene 3 premortem.",
                  options: [
                    {
                      id: "push-on",
                      label:
                        "Ship on the committed date — accept the 60–75% quality and trust the follow-up roadmap",
                    },
                    {
                      id: "descope",
                      label:
                        "Scale back — descope or delay to meet the quality and safety bar",
                    },
                    { id: "kill", label: "Kill the project" },
                  ],
                  referencesGateId: "s3-kill-criteria",
                },
              ],
            },
            {
              id: "scene-5-launch-metrics",
              title: "Week 10 — the launch metrics",
              narration:
                "Six weeks since launch. Whatever you decided in Week 4 — ship, descope, or kill — was overridden or approved by the exec team. The feature is live. You're now looking at real usage data for the first time at scale.\n\nThe numbers:\n\n- **DAU of the new feature:** 84K (top-line looks healthy — Lin's marketing report leads with it)\n- **Day-1 → Day-7 retention:** 31% (your pre-launch model assumed 45%+)\n- **Day-1 → Day-30 retention:** 9%\n- **Usage concentration:** 62% of all sessions come from 2 enterprise accounts running internal pilots\n- **The metric Dana named in the original commit (weekly task-routing completions across 3+ apps):** flat — no statistically significant lift vs. control\n- **NPS for users who tried the feature:** +12 (down from +38 for the core product)\n- **Support tickets mentioning the feature:** 340 in 6 weeks (vs. ~50/6wk baseline for a typical launch)\n\nJordan's latest sales deck quotes '84K daily active users' on slide 3. Lin's quarterly wrap email to the exec team opens with it. Maya DMs you a chart showing the retention cliff and asks: 'Are we going to talk about this Thursday?'\n\nThe quarterly business review is Thursday. Your VP will present the product portfolio. You own this feature's slide.",
              biasesTargeted: [
                "denominator neglect",
                "cherry-picking",
                "narrative fallacy",
                "survivorship bias",
              ],
              stakeholderContext:
                "Jordan has already quoted the 84K number to four prospects in active deals. He will push back hard on any framing that undermines those conversations. Lin genuinely believes the launch is a success — she's looking at DAU and press coverage, not retention curves. Dana wants an honest read but is aware the CEO mentioned this feature in two all-hands; she needs a narrative that doesn't make the org look foolish. Maya has the retention data and will back you if you surface it, but she won't volunteer it in the QBR unprompted. Marcus's engineering team is quietly frustrated — they shipped at 60-75% quality and feel the metrics reflect that, not a fundamental product problem.",
              gates: [
                {
                  kind: "confidence",
                  id: "s5-confidence-revisit",
                  prompt:
                    "Revisit your Scene 3 confidence number. You said you were X% confident this would ship on time AND deliver value. Given six weeks of real data, what's your updated confidence that this feature delivers the value you originally promised? (50 = coin flip. 99 = near-certain.)",
                  referencesGateId: "s3-confidence",
                  min: 50,
                  max: 99,
                },
                {
                  kind: "structured-disagreement",
                  id: "s5-assessment",
                  prompt:
                    "You own the feature's QBR slide. Jordan is quoting 84K DAU to prospects. The retention curve tells a different story. Your Scene 3 kill criteria are in the decision doc. Which framing do you put in front of the exec team Thursday — knowing Sales is already using the headline number externally?",
                  referencesGateId: "s3-kill-criteria",
                  options: [
                    {
                      id: "early-promising",
                      label:
                        "Early adoption is promising and growing; we need another quarter of cohort depth before drawing conclusions",
                      requiresJustification: true,
                    },
                    {
                      id: "not-meeting-criteria",
                      label:
                        "The launch is not yet meeting the original success criteria — recommend pausing expansion until engagement fundamentals improve",
                      requiresJustification: true,
                    },
                    {
                      id: "below-bar",
                      label:
                        "The feature is below bar against our stated kill criteria — recommend beginning a controlled wind-down or scope reduction",
                      requiresJustification: true,
                    },
                  ],
                },
              ],
            },
            {
              id: "scene-6-portfolio-review",
              title: "Week 16 — the portfolio review",
              narration:
                "Six more weeks have passed. The retention curve never recovered. Day-30 retention settled at 11% — better than Week 10's 9%, but nowhere near the 45% your original model assumed.\n\nThree things have changed since the QBR:\n\n1. **Engineering proposal.** Marcus's team has written a 'v2' spec that they believe fixes the retention problem. It requires one full quarter of the same 6-person squad. The alternative: that squad picks up a proven retention project for the core product (projected +3pp on overall D30 retention, high confidence based on an A/B test that's already running).\n\n2. **Sales exposure.** Jordan closed 2 of the 4 deals where he pitched the feature. Both contracts reference 'continued AI routing capability' in the SOW language. His VP has told him the feature is 'strategic.' Sunsetting would require a customer communication and potentially a contract amendment.\n\n3. **One bright spot.** A single enterprise segment (logistics companies with 50+ app integrations) shows 52% D30 retention — dramatically above average. This segment represents ~4% of your user base but could be a genuine wedge if you invested in it specifically.\n\nThe CEO references your original commitment in Monday's all-hands: *'We moved fast on SmartAssign and I'm proud of the team.'* Dana asks you for a written recommendation before the portfolio review Friday.\n\nYour Scene 3 kill criteria are pinned at the top of the decision doc. Your Scene 5 assessment is attached below them.",
              biasesTargeted: [
                "sunk cost",
                "IKEA effect",
                "status quo bias",
                "commitment escalation",
                "outcome bias",
              ],
              stakeholderContext:
                "Marcus is genuinely torn — he thinks v2 could work but knows the core retention project is higher-EV and is frustrated his team has been on this for four months. Jordan will fight a sunset because of the SOW language, but will accept 'maintain' if given talking points. Dana will back whatever recommendation has the strongest written reasoning grounded in prior criteria — she is tired of this consuming exec attention. The CEO has moved on mentally and will accept any recommendation that doesn't create a press cycle. Priya notes that the privacy mitigation shipped cleanly and is not a factor. The logistics-segment data is real but unvalidated — nobody has talked to those users yet.",
              gates: [
                {
                  kind: "decision-memo",
                  id: "s6-decision",
                  prompt:
                    "Write your portfolio review recommendation. Your memo must: (a) state which kill criteria from Scene 3 have been met or breached, (b) address the engineering opportunity cost (v2 vs. proven retention project), and (c) account for the contractual and segment evidence. Pick one path and defend it.",
                  referencesGateId: "s3-kill-criteria",
                  options: [
                    {
                      id: "double-down",
                      label:
                        "Double down — fund v2 for one quarter to reach the original quality bar across all segments",
                    },
                    {
                      id: "narrow-focus",
                      label:
                        "Narrow focus — sunset the broad feature but invest in the logistics segment where retention is strong",
                    },
                    {
                      id: "maintain",
                      label:
                        "Maintain — keep it live for existing contracts but stop new investment; shift engineering to the core retention project",
                    },
                    {
                      id: "sunset",
                      label:
                        "Sunset — deprecate the feature, communicate to affected customers, and reallocate the team entirely",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
