import type { Course } from "../types.js";
import { getContent } from "../generated/content.js";

export const COMMUNICATION_AND_STAKEHOLDERS: Course = {
  id: "communication-and-stakeholders",
  title: "Communication and Stakeholder Management",
  description:
    "The highest-leverage PM skill — from everyday writing and stakeholder mapping through executive alignment and influence without authority.",
  color: "#B07278",
  category: "Communication",
  order: 10,
  difficulty: "intermediate",
  estimatedMinutes: 90,
  tags: ["communication", "stakeholders", "influence", "writing", "alignment"],
  supportsTailoring: true,
  modules: [
    {
      id: 1,
      title: "Foundations of PM Communication",
      description:
        "Why communication is the PM's core skill, how to make it audience-first, and how to pick the right medium for the message.",
      color: "#D19098",
      lessons: [
        {
          id: "communication-and-stakeholders:1-1",
          moduleId: 1,
          title: "Why Communication is the PM's Core Skill",
          summary: "Communication is the PM's highest-leverage tool because PMs have no formal authority — their entire ability to drive outcomes depends on how clearly and honestly they write, speak, and frame decisions.",
          content: getContent("communication-and-stakeholders:1-1"),
          exercise:
            "Estimate what percentage of your last working week was spent on communication (writing, meetings, messages, docs). Now identify the single highest-leverage piece of communication you produced that week. If you couldn't name one, what does that tell you about where your time went?",
        },
        {
          id: "communication-and-stakeholders:1-2",
          moduleId: 1,
          title: "Audience-First Communication",
          summary: "Every piece of PM communication should start not with what you want to say, but with who will read it and what specific action they should take afterward — if you can't name that action, you don't yet know why you're writing.",
          content: getContent("communication-and-stakeholders:1-2"),
          exercise:
            "Take a doc or email you sent recently. Write the sentence: \"After reading this, [my audience] should [specific action].\" How well did the actual doc serve that sentence? What would you cut or reframe if you rewrote it?",
        },
        {
          id: "communication-and-stakeholders:1-3",
          moduleId: 1,
          title: "Choosing the Right Medium",
          summary: "The medium you choose shapes the outcome as much as the content itself — matching synchronous vs. async and written vs. verbal to the situation prevents wasted meetings and unresolved conflicts.",
          content: getContent("communication-and-stakeholders:1-3"),
          exercise:
            "Think about the last meeting you attended that felt unnecessary. Which medium would have served the same purpose better, and why? Now think about the last async thread that dragged on too long. Would a 20-minute synchronous conversation have resolved it faster?",
        },
      ],
      quiz: {
        moduleId: 1,
        questions: [
          {
            question:
              "Why is communication considered the PM's highest-leverage skill?",
            choices: [
              "PMs are judged primarily on how much they write",
              "PMs have limited formal authority, so influence depends on how well they communicate",
              "Communication is the only measurable PM output",
              "Engineers prefer working with PMs who write more",
            ],
            correctIndex: 1,
          },
          {
            question:
              "What is the single best question to ask before drafting any communication?",
            choices: [
              "How long should this be?",
              "What tool should I use?",
              "After reading this, what action should the audience take?",
              "How can I make this sound authoritative?",
            ],
            correctIndex: 2,
          },
          {
            question:
              "When is a synchronous meeting usually the right medium instead of an async doc?",
            choices: [
              "For a routine status update to many people",
              "For a sensitive or emotionally charged conversation",
              "For communicating a simple factual decision",
              "Whenever the PM prefers to talk rather than write",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "On Writing Well",
          author: "William Zinsser",
          description:
            "The canonical book on clear, concise nonfiction writing. Every PM benefits from internalizing its principles about cutting clutter and writing for the reader.",
          url: "https://www.amazon.com/Writing-Well-Classic-Guide-Nonfiction/dp/0060891548",
        },
        {
          type: "book",
          title: "The Sense of Style",
          author: "Steven Pinker",
          description:
            "A modern guide to writing clearly, with a focus on why most professional writing is bad and what the cognitive science of reading tells us about fixing it.",
          url: "https://www.amazon.com/Sense-Style-Thinking-Persons-Writing/dp/0143127799",
        },
        {
          type: "article",
          title: "Skills PMs need to build",
          author: "Lenny Rachitsky (Lenny's Newsletter)",
          description:
            "A breakdown of the core skills that separate great PMs from good ones, with communication consistently ranking near the top.",
          url: "https://www.lennysnewsletter.com/p/jobs-of-product-manager",
        },
        {
          type: "article",
          title: "What is asynchronous communication? Plus, how to implement it",
          author: "Doist",
          description:
            "Practical framework from the Doist team on when to use synchronous vs. asynchronous communication, with concrete decision rules.",
          url: "https://doist.com/blog/asynchronous-communication/",
        },
      ],
    },
    {
      id: 2,
      title: "Written Communication",
      description:
        "The specific documents PMs write — PRDs, strategy docs, one-pagers, and narrative memos — and how to make them clear, useful, and actually read.",
      color: "#A58578",
      lessons: [
        {
          id: "communication-and-stakeholders:2-1",
          moduleId: 2,
          title: "PRDs and Product Specs",
          summary: "A good PRD aligns a team on the problem and solution in a document short enough to actually be read — it is a living reference for shared understanding, not a contract or a bureaucratic exercise.",
          content: getContent("communication-and-stakeholders:2-1"),
          exercise:
            "Take a PRD (or similar spec) you wrote recently. Count how many of the 8 essential sections it has. Which section was weakest or missing? What would adding it have changed about how the team received the doc?",
        },
        {
          id: "communication-and-stakeholders:2-2",
          moduleId: 2,
          title: "Strategy Docs and One-Pagers",
          summary: "The one-pager is the most underused format in PM work because its word-count constraint forces ruthless clarity — if you can't compress your argument into 800 words, the thinking isn't crisp enough yet.",
          content: getContent("communication-and-stakeholders:2-2"),
          exercise:
            "Pick a decision your team is currently working through. Draft a one-pager for it using the 7-section structure. Pay attention to where you're tempted to add more detail — that's usually a sign that your thinking isn't yet crisp enough to compress.",
        },
        {
          id: "communication-and-stakeholders:2-3",
          moduleId: 2,
          title: "Narratives and Decision Memos",
          summary: "Narrative memos produce better decisions than slide decks because full sentences force clearer thinking and prevent writers from hiding weak arguments behind bullet points.",
          content: getContent("communication-and-stakeholders:2-3"),
          exercise:
            "For your most recent major proposal, sketch what it would look like as a 6-page narrative. Which section would be the hardest to write honestly? That's usually where your argument is weakest and where the narrative format would most improve the decision.",
        },
      ],
      quiz: {
        moduleId: 2,
        questions: [
          {
            question:
              "What is the primary purpose of a PRD?",
            choices: [
              "To specify every UI and technical detail so engineers don't have to think",
              "To align engineers, designers, and stakeholders on the problem and solution",
              "To protect the PM from blame if the feature fails",
              "To satisfy a company-wide documentation requirement",
            ],
            correctIndex: 1,
          },
          {
            question:
              "When writing a strategy doc for executives specifically, where should the recommendation go?",
            choices: [
              "At the end, after all the supporting reasoning",
              "In the middle, so the context builds up to it",
              "At the top — lead with the recommendation, then make the case",
              "In an appendix, so execs can choose to read it",
            ],
            correctIndex: 2,
          },
          {
            question:
              "Why do narrative memos produce better decisions than slide decks for complex topics?",
            choices: [
              "Narratives are longer and more thorough",
              "Narratives force full sentences, which force clearer thinking and prevent hiding weak arguments in bullet points",
              "Narratives are faster to write",
              "Narratives are required at most companies",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "article",
          title: "Examples and templates of 1-Pagers and PRDs",
          author: "Lenny Rachitsky (Lenny's Newsletter)",
          description:
            "A comprehensive breakdown of modern PRD and 1-pager formats from top PMs across Airbnb, Figma, Notion, and others — with real examples and templates.",
          url: "https://www.lennysnewsletter.com/p/prds-1-pagers-examples",
        },
        {
          type: "article",
          title: "Why Jeff Bezos Banned PowerPoint at Amazon",
          author: "Justin Bariso (Inc.)",
          description:
            "The origin story and rationale behind Amazon's switch from slide decks to narrative memos — foundational reading for understanding the narrative format.",
          url: "https://www.inc.com/justin-bariso/amazon-jeff-bezos-powerpoint-meetings-how-to-think.html",
        },
        {
          type: "book",
          title: "Writing for Busy Readers",
          author: "Todd Rogers & Jessica Lasky-Fink",
          description:
            "Research-backed guide to writing that actually gets read — with specific, testable principles that apply directly to PM writing.",
          url: "https://www.amazon.com/Writing-Busy-Readers-Communicate-Effectively/dp/0593187482",
        },
        {
          type: "article",
          title: "The Product Strategy Stack",
          author: "Ravi Mehta",
          description:
            "Practical framework from former Tinder CPO Ravi Mehta for structuring strategy docs across company, product, and roadmap layers — with examples.",
          url: "https://www.ravi-mehta.com/product-strategy-stack/",
        },
      ],
    },
    {
      id: 3,
      title: "Mapping and Understanding Stakeholders",
      description:
        "Who your stakeholders actually are, what they actually want, and how to build a working model of the people whose decisions affect your product.",
      color: "#8F5862",
      lessons: [
        {
          id: "communication-and-stakeholders:3-1",
          moduleId: 3,
          title: "Identifying and Mapping Stakeholders",
          summary: "Most PMs define their stakeholder set too narrowly, and the hidden stakeholders they miss — legal, finance, security, regional ops — are the single biggest source of preventable launch delays.",
          content: getContent("communication-and-stakeholders:3-1"),
          exercise:
            "For your current major project, write out your stakeholder map across the four categories. Then ask a teammate \"who am I missing?\" Note who gets added. What does it tell you about the parts of the organization you don't yet have good visibility into?",
        },
        {
          id: "communication-and-stakeholders:3-2",
          moduleId: 3,
          title: "The Influence × Interest Matrix in Practice",
          summary: "The Influence x Interest matrix is only useful if it produces a concrete engagement plan — who gets what communication, when, and in what format — and that plan must be revisited as people's roles and interest shift over the project lifecycle.",
          content: getContent("communication-and-stakeholders:3-2"),
          exercise:
            "Draw the Influence × Interest matrix for your current project with 6-10 named people placed on it. For the \"manage closely\" quadrant, write one specific engagement action you will take in the next week for each person. For the \"keep satisfied\" quadrant, write what your update rhythm should be.",
        },
        {
          id: "communication-and-stakeholders:3-3",
          moduleId: 3,
          title: "Understanding What Each Stakeholder Actually Wants",
          summary: "A stakeholder's stated request is rarely what they actually need — understanding the job pressures behind their asks lets you satisfy the real need without necessarily building the specific thing they asked for, which transforms the relationship from transactional to collaborative.",
          content: getContent("communication-and-stakeholders:3-3"),
          exercise:
            "Pick a stakeholder who recently made a request that felt frustrating or off-target. Write one sentence describing what they literally asked for. Now write one sentence guessing what they actually need (what job-pressure is behind the ask). If you don't know, set up a conversation this week to find out.",
        },
      ],
      quiz: {
        moduleId: 3,
        questions: [
          {
            question:
              "Which stakeholder category is most often overlooked and causes the most preventable launch delays?",
            choices: [
              "Direct collaborators like engineers and designers",
              "Decision-makers like the PM's manager",
              "Hidden functional stakeholders like legal, finance, security, and privacy",
              "External customers",
            ],
            correctIndex: 2,
          },
          {
            question:
              "In the Influence × Interest matrix, how should you engage high-influence, low-interest stakeholders?",
            choices: [
              "Ignore them — they don't care enough to matter",
              "Send them detailed weekly updates to maximize visibility",
              "Send concise periodic updates and escalate risks early, without over-communicating",
              "Invite them to every project meeting",
            ],
            correctIndex: 2,
          },
          {
            question:
              "What does the \"listen for the problem under the solution\" principle mean?",
            choices: [
              "Always build what the stakeholder asks for, even if you disagree",
              "When a stakeholder asks for a specific feature, ask what it would unlock — the real need is usually different from the stated request",
              "Never trust stakeholders; assume every request is hiding a political motive",
              "Write down every request verbatim and implement it later",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Never Split the Difference",
          author: "Chris Voss",
          description:
            "Former FBI hostage negotiator on how to read what people actually want versus what they say they want. Directly applicable to reading stakeholders.",
          url: "https://www.amazon.com/Never-Split-Difference-Negotiating-Depended/dp/0062407805",
        },
        {
          type: "book",
          title: "The Advice Trap",
          author: "Michael Bungay Stanier",
          description:
            "Short, practical book on asking better questions to understand what people really need instead of jumping to solutions.",
          url: "https://www.amazon.com/Advice-Trap-Humble-Curious-Forever/dp/1989025757",
        },
        {
          type: "article",
          title: "The biggest secret of influencing your stakeholders",
          author: "Shreyas Doshi (LinkedIn)",
          description:
            "A focused essay from ex-Stripe PM Shreyas Doshi on how senior PMs manage and influence stakeholders, including concrete examples and common failure modes.",
          url: "https://www.linkedin.com/posts/shreyasdoshi_the-biggest-secret-of-influencing-your-stakeholders-activity-7045178385425186816-QiDl",
        },
        {
          type: "article",
          title: "A PM's guide to influence",
          author: "Jules Walter (via Lenny's Newsletter)",
          description:
            "Practical frameworks for uncovering real stakeholder motivations and influencing without authority — written by a former Slack and YouTube PM.",
          url: "https://www.lennysnewsletter.com/p/a-pms-guide-to-influence",
        },
      ],
    },
    {
      id: 4,
      title: "Managing Up, Across, and Down",
      description:
        "The three directions of workplace influence — and the specific tactics for working effectively with your manager, your peers, and your team.",
      color: "#7A8F8D",
      lessons: [
        {
          id: "communication-and-stakeholders:4-1",
          moduleId: 4,
          title: "Managing Up",
          summary: "Managing up means making your manager's job easier by eliminating surprises, providing clear and reliable updates, and staying explicitly aligned on priorities — not flattery or politics.",
          content: getContent("communication-and-stakeholders:4-1"),
          exercise:
            "Write a one-paragraph status update you could send your manager this week, structured as: (1) what you shipped, (2) what's coming next, (3) what's at risk, (4) what you need. If you couldn't fill in one of those sections, that's the part of your work you and your manager are least aligned on.",
        },
        {
          id: "communication-and-stakeholders:4-2",
          moduleId: 4,
          title: "Managing Across (Peers and Partner Teams)",
          summary: "Cross-team relationships run on an informal ledger of favors, and PMs who invest in helping peers before they need anything build the cooperation capital that makes large-scale impact possible.",
          content: getContent("communication-and-stakeholders:4-2"),
          exercise:
            "Identify the peer or partner team that is most critical to your success this quarter. Rate your \"favor balance\" with them — are you net positive (they owe you), net negative (you owe them), or neutral? If you're net negative or neutral, what's one thing you could do in the next two weeks to shift it to net positive?",
        },
        {
          id: "communication-and-stakeholders:4-3",
          moduleId: 4,
          title: "Influence Without Authority",
          summary: "PMs move organizations through five levers — expertise, data, relationships, framing, and persistence — and of these, relationships compound most powerfully over time, while manipulation destroys all five.",
          content: getContent("communication-and-stakeholders:4-3"),
          exercise:
            "Pick one significant decision at your company that you believe was wrong. Which of the five levers (expertise, data, relationships, framing, persistence) did you use to argue your position, and which ones didn't you use? What would you do differently if you could re-run the argument?",
        },
      ],
      quiz: {
        moduleId: 4,
        questions: [
          {
            question:
              "What is the primary principle of managing up?",
            choices: [
              "Flatter your manager and agree with everything they say",
              "Avoid sharing bad news so your manager stays calm",
              "Make your manager's job easier by giving them no surprises, clear updates, and aligned priorities",
              "Escalate every disagreement to your manager's manager",
            ],
            correctIndex: 2,
          },
          {
            question:
              "Why is pre-wiring cross-team decisions before group meetings so effective?",
            choices: [
              "It avoids all disagreement in the group meeting",
              "Concerns surface privately where they're easier to address, and people feel respected being consulted early",
              "It lets the PM make the decision unilaterally before the meeting",
              "It replaces the need for group meetings entirely",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which of the five levers of influence compounds most over time?",
            choices: [
              "Data — because databases get bigger",
              "Framing — because rhetorical skill grows with practice",
              "Relationships — because long-term trust pays back for years and grows with every successful interaction",
              "Persistence — because repeated requests eventually wear people down",
            ],
            correctIndex: 2,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Influence Without Authority",
          author: "Allan Cohen & David Bradford",
          description:
            "The foundational business book on this topic. A bit dated in style, but the frameworks around reciprocity and currency exchange are timeless.",
          url: "https://www.amazon.com/Influence-Without-Authority-Allan-Cohen/dp/1119347718",
        },
        {
          type: "book",
          title: "The Making of a Manager",
          author: "Julie Zhuo",
          description:
            "A practical, honest guide to management from a former Facebook design lead. The chapters on managing up and managing peers apply directly to PMs.",
          url: "https://www.amazon.com/Making-Manager-What-Everyone-Looks/dp/0735219567",
        },
        {
          type: "article",
          title: "What are the best ways to manage up?",
          author: "Ethan Evans (LinkedIn)",
          description:
            "A former Amazon VP writing practically about what senior leaders look for in PMs, and how to communicate with your manager for maximum effectiveness.",
          url: "https://www.linkedin.com/posts/ethanevansvp_what-are-the-best-ways-to-manage-up-is-activity-7024783383838818306-cbBc",
        },
        {
          type: "article",
          title: "2016 Letter to Shareholders",
          author: "Jeff Bezos (Amazon)",
          description:
            "Bezos's original explanation of the \"disagree and commit\" principle as practiced at Amazon. Short but foundational reading for anyone who wants to argue hard and then move forward cleanly.",
          url: "https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders",
        },
      ],
    },
    {
      id: 5,
      title: "Executive Communication and Decision Meetings",
      description:
        "How to write for and speak to executives, run productive decision meetings, handle disagreement in public, and build trust that compounds over a career.",
      color: "#4A3A35",
      lessons: [
        {
          id: "communication-and-stakeholders:5-1",
          moduleId: 5,
          title: "Executive Communication Principles",
          summary: "Executive communication demands the same skills applied with greater discipline: lead with the conclusion, compress ruthlessly, calibrate your confidence explicitly, and surface risks before anyone asks.",
          content: getContent("communication-and-stakeholders:5-1"),
          exercise:
            "Take a recent email or Slack message you sent to a senior leader. Count the sentences. Now rewrite it with half as many sentences while preserving the main point. What did you cut, and was anything you cut actually necessary?",
        },
        {
          id: "communication-and-stakeholders:5-2",
          moduleId: 5,
          title: "Running Exec Reviews and Decision Meetings",
          summary: "The difference between a productive exec review and a career-damaging one is almost entirely preparation — pre-wiring the decision with each attendee beforehand so the meeting confirms an outcome rather than debating one from scratch.",
          content: getContent("communication-and-stakeholders:5-2"),
          exercise:
            "For your next exec decision meeting, write down: (1) the specific decision being made, (2) who you need to pre-wire before the meeting, (3) what you'll do if the decision can't be reached on the day. If you can't answer any of these, the meeting isn't ready.",
        },
        {
          id: "communication-and-stakeholders:5-3",
          moduleId: 5,
          title: "Handling Disagreement and Building Long-Term Trust",
          summary: "Trust is built through hundreds of small moments of follow-through, honest mistake-ownership, and generous credit-sharing — it compounds silently over years and ultimately determines which PMs organizations build themselves around.",
          content: getContent("communication-and-stakeholders:5-3"),
          exercise:
            "Pick one professional relationship where trust is currently strong and one where it is currently weak. For the strong one, identify what you did over time that built it — so you can keep doing it. For the weak one, identify one specific action you could take in the next two weeks to begin rebuilding. If the answer is \"nothing,\" consider whether you've written that relationship off prematurely.",
        },
      ],
      quiz: {
        moduleId: 5,
        questions: [
          {
            question:
              "What does 'bottom line up front' (BLUF) mean in executive communication?",
            choices: [
              "Always include a summary at the bottom of the document",
              "Start with the main point or recommendation, then explain the rationale",
              "Send updates at the end of the business day",
              "Present the most conservative interpretation first",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Why is pre-wiring a decision before an exec meeting so important?",
            choices: [
              "It lets the PM bypass the meeting entirely",
              "Pre-wiring surfaces resistance privately, ensures no ambushes, and turns the meeting into confirmation rather than debate",
              "It satisfies a formal process requirement at most companies",
              "It gives the PM time to rehearse their presentation",
            ],
            correctIndex: 1,
          },
          {
            question:
              "What does 'disagree and commit' require after you lose an argument?",
            choices: [
              "Continue arguing until the decision is reversed",
              "Publicly support the decision while privately complaining",
              "Fully support the decision without undermining it, even if you still think it was wrong",
              "Immediately escalate to your manager's manager",
            ],
            correctIndex: 2,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "The Trusted Advisor",
          author: "David Maister, Charles Green & Robert Galford",
          description:
            "The classic book on building trust in professional relationships. The 'trust equation' it introduces is directly applicable to PM work with executives and stakeholders.",
          url: "https://www.amazon.com/Trusted-Advisor-David-H-Maister/dp/0743212347",
        },
        {
          type: "book",
          title: "Working Backwards",
          author: "Colin Bryar & Bill Carr",
          description:
            "Two former Amazon executives on how Amazon's written culture, six-pagers, and decision-making rituals actually work. Essential for understanding narrative-based exec communication.",
          url: "https://www.amazon.com/Working-Backwards-Insights-Stories-Secrets/dp/1250267595",
        },
        {
          type: "article",
          title: "How you do in Product Review meetings is vital for your career",
          author: "Shreyas Doshi (LinkedIn)",
          description:
            "Tactical guide from ex-Stripe PM Shreyas Doshi on presenting to senior leaders in product review meetings, including framing, compression, and handling difficult questions.",
          url: "https://www.linkedin.com/posts/shreyasdoshi_like-it-or-not-how-you-do-in-product-review-activity-7051369033467658240-Wyv2",
        },
        {
          type: "article",
          title: "Tobi Lütke: The Trust Battery",
          author: "Tobi Lütke (via The Knowledge Project, Farnam Street)",
          description:
            "Shopify CEO's model of trust as a battery that charges and discharges with every interaction. A useful mental model for thinking about how trust compounds over time.",
          url: "https://fs.blog/knowledge-project-podcast/tobi-lutke/",
        },
      ],
    },
  ],
};
