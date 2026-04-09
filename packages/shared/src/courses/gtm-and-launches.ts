import type { Course } from "../types.js";
import { getContent } from "../generated/content.js";

export const GTM_AND_LAUNCHES: Course = {
  id: "gtm-and-launches",
  title: "Go-to-Market & Product Launches",
  description:
    "Plan, position, and ship launches that actually move the needle — from pre-launch beta through post-launch iteration.",
  color: "#8B5E83",
  category: "Go-to-Market",
  order: 5,
  difficulty: "intermediate",
  estimatedMinutes: 90,
  tags: ["go-to-market", "launches", "positioning", "beta", "post-launch"],
  supportsTailoring: true,
  modules: [
    {
      id: 1,
      title: "GTM Fundamentals",
      description:
        "Understand what go-to-market actually means, where the PM fits in, and how different GTM motions shape every launch decision.",
      color: "#B07095",
      lessons: [
        {
          id: "gtm-and-launches:1-1",
          moduleId: 1,
          title: "What is Go-to-Market?",
          summary:
            "GTM is the set of decisions about audience, positioning, channels, and timing that determine whether a product gets adopted or ships to silence. The best PMs treat it as part of the product, not a post-build hand-off.",
          content: getContent("gtm-and-launches:1-1"),
          exercise:
            "Pick a feature your team has shipped recently. Write one-sentence answers for each of the four GTM components (audience, positioning, channels, timing). Which component was weakest, and what did that cost you?",
        },
        {
          id: "gtm-and-launches:1-2",
          moduleId: 1,
          title: "The PM / PMM Partnership",
          summary:
            "PMs own the problem and solution; PMMs own positioning, messaging, and sales enablement. The partnership breaks when PMMs are brought in at code-freeze instead of at problem definition, so co-develop the narrative early.",
          content: getContent("gtm-and-launches:1-2"),
          exercise:
            "Draw a simple two-column table: PM responsibilities and PMM responsibilities. Fill it in for your current team (or a team you work with). Identify one item that's currently in the wrong column or falling through the cracks.",
        },
        {
          id: "gtm-and-launches:1-3",
          moduleId: 1,
          title: "GTM Motions: PLG, Sales-Led, and Hybrid",
          summary:
            "Your company's GTM motion -- product-led, sales-led, or hybrid -- dictates which channels, metrics, and launch tactics apply. Launching with the wrong motion's playbook means you either underinvest or overinvest in the wrong places.",
          content: getContent("gtm-and-launches:1-3"),
          exercise:
            "Identify your company's primary GTM motion (PLG, sales-led, or hybrid). Name one launch decision you'd make differently if the motion were the opposite. What does this tell you about where your launch work should focus?",
        },
      ],
      quiz: {
        moduleId: 1,
        questions: [
          {
            question:
              "Which of the following is typically owned by the PMM, not the PM?",
            choices: [
              "The solution design and scope",
              "Engineering execution and quality",
              "Positioning, messaging, and sales enablement",
              "Product activation and retention metrics",
            ],
            correctIndex: 2,
          },
          {
            question:
              "A company sells a self-serve product where users sign up, activate, and upgrade without talking to sales. Which GTM motion best describes this?",
            choices: [
              "Sales-led growth",
              "Product-led growth",
              "Channel-led growth",
              "Account-based marketing",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which statement best captures the relationship between GTM and product strategy?",
            choices: [
              "GTM is a subset of product strategy",
              "GTM and product strategy are the same thing",
              "Product strategy decides what to build; GTM decides how it reaches the people who need it",
              "GTM only matters after the product is code-complete",
            ],
            correctIndex: 2,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Obviously Awesome",
          author: "April Dunford",
          description:
            "The definitive guide to positioning products — establishes the vocabulary and framework used throughout modern PM and PMM practice.",
          url: "https://www.amazon.com/Obviously-Awesome-Product-Positioning-Customers/dp/1999023005",
        },
        {
          type: "book",
          title: "Product-Led Growth",
          author: "Wes Bush",
          description:
            "How the best PLG companies design the product itself as the primary acquisition channel, with practical frameworks for activation and monetization.",
          url: "https://www.amazon.com/Product-Led-Growth-Build-Product-Itself/dp/1798434520",
        },
        {
          type: "article",
          title: "Bringing product marketing and product management together",
          author: "Product Marketing Alliance",
          description:
            "Concrete breakdown of PM vs PMM responsibilities with examples from top companies and advice on navigating overlap.",
          url: "https://www.productmarketingalliance.com/bringing-product-marketing-and-product-management-together/",
        },
        {
          type: "article",
          title: "The Product-Led Growth Market Map",
          author: "OpenView Partners",
          description:
            "OpenView's framework for understanding product-led growth motions and identifying which approach fits your product, customer, and company stage.",
          url: "https://openviewpartners.com/blog/the-product-led-growth-market-map/",
        },
      ],
    },
    {
      id: 2,
      title: "Positioning & Messaging",
      description:
        "Decide what your product is, who it's for, and how to say it — the work that determines whether a launch lands or spins.",
      color: "#5B8C85",
      lessons: [
        {
          id: "gtm-and-launches:2-1",
          moduleId: 2,
          title: "Positioning Fundamentals",
          summary:
            "Positioning defines how your product is the best in the world at something a specific audience deeply cares about. Every downstream GTM decision derives from it, so launches that 'feel off' almost always trace back to positioning problems, not execution.",
          content: getContent("gtm-and-launches:2-1"),
          exercise:
            "For your product, write a one-sentence answer to each of Dunford's five components. Which one was hardest to answer clearly? That's the component most likely to be dragging your GTM down.",
        },
        {
          id: "gtm-and-launches:2-2",
          moduleId: 2,
          title: "Writing Clear Messaging",
          summary:
            "Messaging translates positioning into language scanners actually read -- headline, subhead, three pillars, and proof points. Lead with value over mechanism, use the customer's words, be ruthlessly specific, and treat launch day as the start of messaging iteration, not the end.",
          content: getContent("gtm-and-launches:2-2"),
          exercise:
            "Take your product's current headline. Show it to someone unfamiliar with your product and ask them to explain what the product does and who it's for. Note where they struggled. Rewrite the headline to fix the weakest part.",
        },
        {
          id: "gtm-and-launches:2-3",
          moduleId: 2,
          title: "Differentiation and Competitive Framing",
          summary:
            "Effective competitive positioning requires choosing between naming competitors directly, referencing the category, or creating a new category entirely. If you can't articulate a dimension where you're dramatically better -- not just different -- your positioning is underbaked.",
          content: getContent("gtm-and-launches:2-3"),
          exercise:
            "Pick your top competitor. Write one sentence that honestly explains the dimension where you are dramatically better than them. If you can't write a confident sentence, your differentiation needs work before your next launch.",
        },
      ],
      quiz: {
        moduleId: 2,
        questions: [
          {
            question:
              "Which is the first component of April Dunford's positioning framework?",
            choices: [
              "The tagline",
              "Competitive alternatives",
              "The sales pitch",
              "Pricing and packaging",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which messaging principle is most important for launch headlines?",
            choices: [
              "Include as much detail as possible so nothing is missed",
              "Write for scanners — assume most readers only see the headline",
              "Always mention competitors by name",
              "Prioritize clever wordplay over clarity",
            ],
            correctIndex: 1,
          },
          {
            question:
              "When does category creation make sense as a competitive strategy?",
            choices: [
              "Always — it's the strongest form of positioning",
              "Never — buyers only understand established categories",
              "When your unique attributes don't fit existing categories and those categories are crowded or commoditized",
              "Only for consumer products, never for B2B",
            ],
            correctIndex: 2,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Obviously Awesome",
          author: "April Dunford",
          description:
            "The core framework for positioning — five components, a repeatable process, and case studies from B2B software companies.",
          url: "https://www.amazon.com/Obviously-Awesome-Product-Positioning-Customers/dp/1999023005",
        },
        {
          type: "book",
          title: "Sales Pitch",
          author: "April Dunford",
          description:
            "Dunford's follow-up on how to translate positioning into a sales narrative that actually closes deals. Essential for sales-led launches.",
          url: "https://www.amazon.com/Sales-Pitch-Craft-Story-Stand/dp/1999023021",
        },
        {
          type: "book",
          title: "Positioning: The Battle for Your Mind",
          author: "Al Ries & Jack Trout",
          description:
            "The original 1981 book that introduced positioning as a marketing discipline. Dated examples, timeless principles.",
          url: "https://www.amazon.com/Positioning-Battle-Your-Al-Ries/dp/0071373586",
        },
        {
          type: "article",
          title: "PMM Teardown Tuesday: Stripe Homepage",
          author: "Justin Topliff",
          description:
            "A line-by-line PMM teardown of Stripe's homepage — worth studying as a model for clarity, hierarchy, and specificity in product messaging.",
          url: "https://justintopliff.com/blog/tuesday-teardown-stripe-homepage/",
        },
      ],
    },
    {
      id: 3,
      title: "Launch Planning",
      description:
        "Turn positioning into a coordinated plan: right-sized launch tiers, a tight launch plan document, and cross-functional alignment before launch week.",
      color: "#9B7FB5",
      lessons: [
        {
          id: "gtm-and-launches:3-1",
          moduleId: 3,
          title: "Launch Tiers",
          summary:
            "A tiering system (Tier 1 for story-changing, Tier 2 for meaningful, Tier 3 for incremental) matches launch investment to actual impact. Over-launching minor features erodes trust and trains the market to ignore you.",
          content: getContent("gtm-and-launches:3-1"),
          exercise:
            "List the last 5 things your team shipped. Assign each a tier (1, 2, or 3). How many were Tier 1 according to your classification? If the answer is more than one, your tier discipline is probably loose — what would you reclassify?",
        },
        {
          id: "gtm-and-launches:3-2",
          moduleId: 3,
          title: "The Launch Plan Document",
          summary:
            "The best launch plans fit on one page and answer eight questions: what/why, goals, audience, positioning, channels/timeline, named owners, risks, and post-launch. The plan's value comes from people trusting it to be current, so keep it living and strip away formatting exercises.",
          content: getContent("gtm-and-launches:3-2"),
          exercise:
            "Draft a one-page launch plan for a feature your team is working on (real or hypothetical). Include all 8 sections. Which section was hardest to fill in? That gap is probably your biggest launch risk.",
        },
        {
          id: "gtm-and-launches:3-3",
          moduleId: 3,
          title: "Cross-Functional Coordination",
          summary:
            "A launch is the most cross-functional thing a PM does, easily spanning 15+ people across 8 functions. The biggest coordination failure is when every function thinks they're aligned because they talked to the PM individually but never to each other.",
          content: getContent("gtm-and-launches:3-3"),
          exercise:
            "For a launch you're planning (or your team's last launch), list every function that needs to be involved. Put a star next to the ones that were brought in late or missed. For each starred function, write one sentence on what you'd do differently next time.",
        },
      ],
      quiz: {
        moduleId: 3,
        questions: [
          {
            question:
              "What is the main risk of classifying too many launches as Tier 1?",
            choices: [
              "Engineering teams burn out from the extra work",
              "Launch channels get overused and the market starts ignoring announcements",
              "Competitors see everything as a major move",
              "The launch plan document becomes too long",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which of these belongs in a launch plan document?",
            choices: [
              "Detailed engineering implementation notes",
              "Named owners for every deliverable",
              "The full positioning rationale (multi-page)",
              "Draft content for every channel",
            ],
            correctIndex: 1,
          },
          {
            question:
              "What is the primary purpose of a launch readiness review?",
            choices: [
              "To approve the launch plan one final time",
              "To celebrate the team before launch day",
              "To surface risk honestly and make a clear go/no-go decision",
              "To assign last-minute tasks",
            ],
            correctIndex: 2,
          },
        ],
      },
      resources: [
        {
          type: "article",
          title: "Craft product launch tiers like an Atlassian PMM",
          author: "Ashley Faus, Atlassian (via Product Marketing Adventures)",
          description:
            "A practical walkthrough of how Atlassian's Head of Lifecycle Marketing classifies launches and matches investment to tier — useful as a template to adapt.",
          url: "https://www.productmarketingadventures.com/podcast/atlassian",
        },
        {
          type: "article",
          title: "How to launch and grow your product",
          author: "Ryan Hoover (via Lenny's Newsletter)",
          description:
            "A detailed playbook of everything a PM should coordinate for a product launch, from the founder of Product Hunt and Weekend Fund.",
          url: "https://www.lennysnewsletter.com/p/how-to-launch-and-grow-your-product",
        },
        {
          type: "article",
          title: "The Ultimate Product Launch Plan for New Product Marketers",
          author: "LaunchNotes",
          description:
            "Framework for planning and running product launches in B2B SaaS, including templates for launch plans and readiness reviews.",
          url: "https://www.launchnotes.com/blog/the-ultimate-product-launch-plan-for-new-product-marketers",
        },
        {
          type: "book",
          title: "Shape Up",
          author: "Ryan Singer (Basecamp)",
          description:
            "Not a launch book, but the 'pitch' artifact it describes is an excellent model for the tight, one-page launch brief this lesson advocates for.",
          url: "https://basecamp.com/shapeup",
        },
      ],
    },
    {
      id: 4,
      title: "Launch Execution",
      description:
        "From closed beta through launch day through the first week after — the tactical work of actually shipping a launch.",
      color: "#7D4B6A",
      lessons: [
        {
          id: "gtm-and-launches:4-1",
          moduleId: 4,
          title: "Pre-Launch: Beta, Early Access, and Readiness",
          summary:
            "The pre-launch phase is where launches are won or lost. A well-designed beta with 10-30 engaged users from the target segment produces better signal than 1,000 passive ones, and a rigorous readiness checklist prevents the last-week scramble that derails quality.",
          content: getContent("gtm-and-launches:4-1"),
          exercise:
            "For a recent (or upcoming) launch, list the three most important beta learnings — what did the beta teach you that you didn't know before? If you can't name three, the beta was probably underdesigned. What would you change next time?",
        },
        {
          id: "gtm-and-launches:4-2",
          moduleId: 4,
          title: "Launch Day: Channels and Sequencing",
          summary:
            "Launch day is about coordinating owned, earned, and paid channels in the right sequence -- enterprise customers before blog posts, partners before press, employees before customers. Get the order wrong and you lose goodwill with the people who matter most.",
          content: getContent("gtm-and-launches:4-2"),
          exercise:
            "Sketch the launch-day sequence for your next launch (or the last one). List the first 5 things that happen, in order, with approximate times. Where would a mistake in ordering do the most damage? That's where you should have a written plan, not just an assumption.",
        },
        {
          id: "gtm-and-launches:4-3",
          moduleId: 4,
          title: "Post-Launch: Measurement and Iteration",
          summary:
            "The best teams treat launch day as the starting line, not the finish line. Measuring only leading metrics and declaring victory is the biggest post-launch mistake -- a launch with huge day-1 signups but no week-4 retention is just a successful marketing campaign for a product nobody wanted.",
          content: getContent("gtm-and-launches:4-3"),
          exercise:
            "For your last launch, write down one leading metric and one lagging metric you actually tracked. If you only tracked leading metrics, why? What would you have done differently if you'd known the lagging metric at week 4?",
        },
      ],
      quiz: {
        moduleId: 4,
        questions: [
          {
            question:
              "What is the primary purpose of a closed beta program?",
            choices: [
              "To give as many users as possible early access",
              "To validate the product under real conditions, generate proof points, and identify issues before public launch",
              "To delay the launch if needed",
              "To satisfy sales requests for early demos",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Which statement best describes the difference between leading and lagging launch metrics?",
            choices: [
              "Leading metrics matter more than lagging metrics",
              "Leading metrics are early signals; lagging metrics tell you whether the launch actually succeeded",
              "Lagging metrics only matter for enterprise launches",
              "They are the same thing measured differently",
            ],
            correctIndex: 1,
          },
          {
            question:
              "Who should typically hear about a launch first, before the blog post goes live?",
            choices: [
              "The press and analysts",
              "Enterprise customers, through their account executives",
              "Social media followers",
              "Random website visitors",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "article",
          title: "How Notion Does Marketing",
          author: "First Round Review",
          description:
            "A deep dive into Notion's community-led launch and growth playbook, including beta design, launch-day amplification, and post-launch iteration. A model for PLG launches.",
          url: "https://review.firstround.com/how-notion-does-marketing-a-deep-dive-into-its-community-influencers-growth-playbooks/",
        },
        {
          type: "article",
          title: "Project Retrospective Meeting Template",
          author: "Reforge",
          description:
            "A structured template for running post-launch retrospectives that capture real learnings instead of feel-good summaries.",
          url: "https://www.reforge.com/c/product-management-foundations-eg/feature-launch--iteration/bonus-maps--templates/project-retrospective-meeting-template",
        },
        {
          type: "article",
          title: "The most important consumer metrics to track",
          author: "Lenny Rachitsky (Lenny's Newsletter)",
          description:
            "How top companies define success — with concrete examples of leading and lagging metrics across product types, including post-launch measurement.",
          url: "https://www.lennysnewsletter.com/p/the-most-important-consumer-metrics",
        },
        {
          type: "book",
          title: "The Lean Startup",
          author: "Eric Ries",
          description:
            "The foundational book on build-measure-learn cycles, which underpins the post-launch iteration mindset described in this module.",
          url: "https://www.amazon.com/Lean-Startup-Entrepreneurs-Continuous-Innovation/dp/0307887898",
        },
      ],
    },
    {
      id: 5,
      title: "Sustaining Momentum & Lifecycle",
      description:
        "What to do after launch day: drive the second wave of adoption, tailor launches to different audiences, and diagnose and recover when launches fall flat.",
      color: "#8A8A5C",
      lessons: [
        {
          id: "gtm-and-launches:5-1",
          moduleId: 5,
          title: "Sustaining Momentum After Launch",
          summary:
            "Most launches die in week 3 because the team moves on, not because the product is bad. The second wave of adoption -- driven by lifecycle messaging, contextual nudges, real case studies, and sales enablement refreshes -- is the highest-leverage post-launch work a PM can do.",
          content: getContent("gtm-and-launches:5-1"),
          exercise:
            "For the last feature your team launched, what happened in weeks 3-8 after launch? If the answer is 'we moved on,' what one tactic from this lesson could have been applied to drive a second wave? Why wasn't it?",
        },
        {
          id: "gtm-and-launches:5-2",
          moduleId: 5,
          title: "Launches for Different Audiences",
          summary:
            "Enterprise, SMB, consumer, and developer audiences each have fundamentally different launch playbooks -- different channels, timelines, and success patterns. Launching in a style mismatched to the audience (enterprise trying to be cool, consumer pretending to be enterprise) fails on both fronts.",
          content: getContent("gtm-and-launches:5-2"),
          exercise:
            "Identify your product's primary audience (enterprise, SMB, consumer, developer). Now list one launch tactic from a different audience category that your team has mistakenly used. What did it cost you?",
        },
        {
          id: "gtm-and-launches:5-3",
          moduleId: 5,
          title: "When Launches Fail (and How to Recover)",
          summary:
            "Launch failures fall into three distinct categories -- product, positioning, or distribution -- and each requires a completely different recovery. Diagnose by examining where users drop off in the funnel, then either relaunch with new framing, iterate the product, or have the maturity to sunset.",
          content: getContent("gtm-and-launches:5-3"),
          exercise:
            "Think about a launch (yours or someone else's) that you'd describe as a flop. Diagnose it as product, positioning, or distribution. What's your evidence? If you had been the PM, what would you have done in the first 2 weeks after realizing it wasn't working?",
        },
      ],
      quiz: {
        moduleId: 5,
        questions: [
          {
            question:
              "Why do most launches fade around week 3 after launch day?",
            choices: [
              "The product naturally stops working",
              "The team stops paying attention and moves to the next thing",
              "Early adopters always churn at week 3",
              "Marketing budgets run out at week 3",
            ],
            correctIndex: 1,
          },
          {
            question:
              "A launch has low traffic and reach, but the few users who did try the product loved it and are using it heavily. What kind of failure is this?",
            choices: [
              "Product problem",
              "Positioning problem",
              "Distribution problem",
              "Not a failure",
            ],
            correctIndex: 2,
          },
          {
            question:
              "Which tactic is most appropriate for an enterprise software launch?",
            choices: [
              "Relying primarily on Hacker News and Reddit posts",
              "Analyst briefings, reference customers, and sales enablement",
              "Viral waitlist mechanics",
              "In-product banners as the only channel",
            ],
            correctIndex: 1,
          },
        ],
      },
      resources: [
        {
          type: "book",
          title: "Crossing the Chasm",
          author: "Geoffrey Moore",
          description:
            "The classic framework on adoption lifecycle — why early adopters differ from mainstream buyers, and how to cross the gap between them. Essential for understanding the second wave.",
          url: "https://www.amazon.com/Crossing-Chasm-3rd-Disruptive-Mainstream/dp/0062292986",
        },
        {
          type: "book",
          title: "The Cold Start Problem",
          author: "Andrew Chen",
          description:
            "How to build and launch products that need network effects to work — with case studies on overcoming the early adoption gap and sustaining momentum.",
          url: "https://www.amazon.com/Cold-Start-Problem-Andrew-Chen/dp/0062969749",
        },
        {
          type: "article",
          title: "How Superhuman Built an Engine to Find Product/Market Fit",
          author: "First Round Review",
          description:
            "A widely-cited case study on using the Sean Ellis 'very disappointed' test to diagnose and fix launch and adoption problems.",
          url: "https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/",
        },
        {
          type: "article",
          title: "Product Work Beyond Product Market Fit",
          author: "Reforge",
          description:
            "Tactical guide to expanding and sustaining a product after the initial launch — including diagnosing what's working, what isn't, and how to relaunch when needed.",
          url: "https://www.reforge.com/blog/product-work-beyond-product-market-fit",
        },
      ],
    },
  ],
};
