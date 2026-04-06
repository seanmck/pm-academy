import type { Module } from "./types.js";

export const COURSE_DATA: Module[] = [
  {
    id: 1,
    title: "The PM Role",
    description:
      "Understand what product managers do, the different types of PM roles, and the core toolkit every PM needs.",
    color: "#E07A5F",
    lessons: [
      {
        id: "1-1",
        moduleId: 1,
        title: "What is Product Management?",
        content:
          "Product management sits at the intersection of business, technology, and user experience. A product manager is responsible for the strategy, roadmap, and feature definition of a product.\n\n• Business: PMs ensure the product delivers value to the company — revenue, retention, market share.\n• Technology: PMs work with engineers to understand what's feasible, estimate effort, and make trade-offs.\n• User Experience: PMs advocate for the user, ensuring the product solves real problems in an intuitive way.\n\nThe PM doesn't manage people — they manage the product. They influence through communication, data, and trust rather than authority. A PM's job is to make sure the right product gets built, for the right audience, at the right time.\n\nKey responsibilities include: defining the product vision, gathering and prioritizing requirements, working cross-functionally with engineering/design/marketing, and measuring success through metrics.",
        exercise:
          "Think about a product you use daily. Identify one decision the PM likely made at the intersection of business, technology, and UX. Write 2-3 sentences explaining the trade-off involved.",
        realWorldExamples: [
          {
            company: "Instagram",
            title: "Cutting Burbn down to one feature",
            story:
              "In 2010, Kevin Systrom's first app, Burbn, was a cluttered HTML5 check-in app with photos, plans, and points. After watching how people actually used it, he and Mike Krieger stripped out everything except photo sharing with filters and comments — a painful call that killed most of the code they had written. Eight weeks later they relaunched as Instagram and hit 25,000 users on day one.",
            takeaway:
              "The PM call sat squarely at the business/tech/UX intersection: the engineering work was real, but users only cared about photos, and the business needed focus to break out.",
          },
          {
            company: "Gmail",
            title: "1 GB of storage in 2004",
            story:
              "When Paul Buchheit and the Gmail team were preparing to launch, Hotmail and Yahoo offered 2-4 MB inboxes. Giving every user 1 GB — 250x the competition — looked reckless on the infrastructure side and risky commercially, but it was the only way to make 'never delete email' a real user experience. Google launched on April 1, 2004, and most people assumed it was an April Fools' joke.",
            takeaway:
              "A memorable product decision is rarely just a UX choice — it forces hard calls about what the business can afford and what the stack can support.",
          },
        ],
      },
      {
        id: "1-2",
        moduleId: 1,
        title: "Types of Product Managers",
        content:
          "Not all PM roles are the same. The scope, focus, and day-to-day work vary significantly based on company stage and specialization.\n\nBy company stage:\n• Startup PM: Wears many hats. Closer to founder-mode — handles strategy, research, and sometimes design or marketing. Moves fast with less process.\n• Growth-stage PM: More defined role. Works within an established team structure. Focuses on scaling what works and finding new growth levers.\n• Enterprise PM: Operates in a large organization with many stakeholders. More process, more politics, more coordination. Often manages a specific feature area or platform.\n\nBy focus area:\n• Growth PM: Focuses on acquisition, activation, retention metrics. Runs experiments and optimizes funnels.\n• Platform PM: Manages internal tools, APIs, or infrastructure that other teams build on.\n• Data PM: Focuses on data products, analytics platforms, or ML-powered features.\n• Technical PM: Works on deeply technical products (developer tools, infrastructure). Often has an engineering background.\n\nUnderstanding these distinctions helps you identify where you fit and what skills to develop.",
        exercise:
          "Based on your current role or the team you work with, which PM type best describes the PM role needed? Explain why in 3-4 sentences.",
        realWorldExamples: [
          {
            company: "Dropbox",
            title: "Sean Ellis and the birth of the Growth PM",
            story:
              "At Dropbox around 2008, Sean Ellis was brought in to run growth after traditional marketing channels weren't scaling. Instead of running campaigns, he built a funnel: activation, retention, referral. The Dropbox referral program (extra storage for inviting friends) came out of that work and drove signups up 60%. Ellis later coined the term 'growth hacker' to describe this hybrid PM/marketing/engineering role.",
            takeaway:
              "Growth PMs look nothing like feature PMs day-to-day — they live in funnels, experiments, and activation metrics, not in roadmaps.",
          },
          {
            company: "Stripe",
            title: "Platform PMs who write API docs",
            story:
              "Stripe's payments APIs are products in themselves, and its platform PMs obsess over details most feature PMs never touch: error codes, idempotency keys, webhook retry semantics, SDK shapes across 7+ languages. A Stripe platform PM's 'user' is another developer integrating the API at 2am, which is why Stripe famously treats documentation as a core part of the product.",
            takeaway:
              "Platform PMs optimize for developer ergonomics and backwards compatibility — success looks more like great docs and stable contracts than flashy UI.",
          },
        ],
      },
      {
        id: "1-3",
        moduleId: 1,
        title: "The PM Toolkit",
        content:
          "Every PM needs a core set of skills and practices that form a repeatable cycle. This toolkit isn't about specific tools (Jira, Figma, etc.) — it's about the underlying disciplines.\n\nThe PM Lifecycle:\n1. Discover: Understand the problem space. Talk to users, analyze data, study the market. The goal is to find problems worth solving.\n2. Define: Translate discovery insights into clear requirements. Write user stories, define success metrics, create wireframes or specs.\n3. Prioritize: You'll always have more ideas than capacity. Use frameworks (RICE, MoSCoW, Value vs. Effort) to decide what to build first.\n4. Measure: After shipping, measure the impact. Did it move the metrics you defined? What did you learn?\n\nThis cycle repeats continuously. Good PMs run multiple cycles in parallel across different features and timeframes.\n\nEssential soft skills:\n• Communication (written and verbal)\n• Stakeholder management\n• Decision-making under uncertainty\n• Saying \"no\" with empathy and data",
        exercise:
          "Map your team's current workflow to the PM lifecycle (Discover → Define → Prioritize → Measure). Where is the biggest gap? What would you change first?",
        realWorldExamples: [
          {
            company: "Superhuman",
            title: "Rahul Vohra's product/market fit engine",
            story:
              "Before scaling Superhuman, CEO Rahul Vohra built a repeatable PM loop around a single survey question: 'How would you feel if you could no longer use Superhuman?' He segmented users who answered 'very disappointed,' interviewed them to understand why they loved it, then shaped the roadmap around amplifying those reasons and removing blockers for the 'somewhat disappointed' segment. Every cycle — discover → define → prioritize → measure — was tied to that one number.",
            takeaway:
              "The PM toolkit doesn't have to be elaborate. A tight, repeatable cycle around a single diagnostic metric can be more powerful than a binder full of frameworks.",
          },
          {
            company: "Slack",
            title: "Iterating with beta teams before launch",
            story:
              "Before Slack's 2014 public launch, Tiny Speck ran a closed beta with a handful of friendly companies, including Rdio. The team watched how real teams used channels and DMs, then rebuilt onboarding, notifications, and search based on what they saw. Stewart Butterfield has said Slack was 'sold, not launched' — each new customer was a discovery cycle before the next feature batch.",
            takeaway:
              "Discover-define-prioritize-measure doesn't live in a spreadsheet; for Slack it lived in shared channels with real beta customers.",
          },
        ],
      },
    ],
    quiz: {
      moduleId: 1,
      questions: [
        {
          question:
            "What three areas does product management sit at the intersection of?",
          choices: [
            "Business, Technology, User Experience",
            "Sales, Marketing, Engineering",
            "Design, Research, Analytics",
            "Strategy, Operations, Finance",
          ],
          correctIndex: 0,
        },
        {
          question:
            "Which PM type typically focuses on acquisition, activation, and retention metrics?",
          choices: [
            "Platform PM",
            "Growth PM",
            "Technical PM",
            "Enterprise PM",
          ],
          correctIndex: 1,
        },
        {
          question:
            "What are the four stages of the PM lifecycle?",
          choices: [
            "Plan, Build, Test, Deploy",
            "Research, Design, Develop, Launch",
            "Discover, Define, Prioritize, Measure",
            "Ideate, Prototype, Validate, Scale",
          ],
          correctIndex: 2,
        },
      ],
    },
    resources: [
      {
        type: "book",
        title: "Inspired: How to Create Tech Products Customers Love",
        author: "Marty Cagan",
        description:
          "The definitive guide to modern product management — covers the role, team structure, and how the best product companies work.",
      },
      {
        type: "book",
        title: "Cracking the PM Interview",
        author: "Gayle Laakmann McDowell & Jackie Bavaro",
        description:
          "Practical overview of PM roles across different company types, with frameworks for thinking about product problems.",
      },
      {
        type: "article",
        title: "Good Product Manager / Bad Product Manager",
        author: "Ben Horowitz",
        description:
          "The classic essay that shaped how the industry thinks about what separates effective PMs from ineffective ones.",
      },
      {
        type: "article",
        title: "What Distinguishes the Top 1% of Product Managers",
        author: "Ian McAllister (via Lenny's Newsletter)",
        description:
          "A widely-shared breakdown of the traits and habits that set exceptional PMs apart from the rest.",
      },
    ],
  },
  {
    id: 2,
    title: "Discovery & Research",
    description:
      "Learn why discovery is critical, how to conduct user interviews, and other research methods to validate your assumptions.",
    color: "#3D405B",
    lessons: [
      {
        id: "2-1",
        moduleId: 2,
        title: "Why Discovery Matters",
        content:
          "Discovery is the process of understanding the problem before committing to a solution. It's the most important phase of product development — and the most commonly skipped.\n\nWhy teams skip discovery:\n• Pressure to ship quickly\n• Overconfidence in their understanding of the problem\n• Stakeholders who come with solutions, not problems\n• Fear that research will slow things down\n\nWhat happens without discovery:\n• You build the wrong thing (most common cause of product failure)\n• You solve a real problem but in a way users don't adopt\n• You invest months of engineering time on low-impact work\n\nThe risk curve: Risk is highest at the start of a project when you know the least. Discovery front-loads learning, reducing risk before you commit expensive engineering resources. Every hour of discovery can save 10-100 hours of building the wrong thing.\n\nGood discovery answers four questions:\n1. Is this a real problem? (Value risk)\n2. Can users figure out how to use it? (Usability risk)\n3. Can we build it? (Feasibility risk)\n4. Does it work for our business? (Viability risk)",
        exercise:
          "Think of a recent feature your team built or is planning. Which of the four risk questions (value, usability, feasibility, viability) was least addressed? What would you do differently?",
        realWorldExamples: [
          {
            company: "Google",
            title: "Google Glass and the missing usability risk",
            story:
              "Google Glass launched to Explorers in 2013 with impressive technology: a heads-up display, camera, and voice control in a wearable. What Google didn't do was seriously test how other people would react to being near a Glass wearer. Bars banned them, the term 'Glasshole' entered the dictionary, and the consumer product was pulled in 2015. The tech worked; the social context didn't.",
            takeaway:
              "A team can nail feasibility and still skip the value and usability questions. Discovery isn't just asking 'can we build it' — it's asking 'will humans accept it in the real world?'",
          },
          {
            company: "Quibi",
            title: "$1.75B with no discovery loop",
            story:
              "Quibi raised $1.75 billion and launched in April 2020 with short-form premium video optimized for mobile. The founders assumed commuters wanted 10-minute Hollywood shows on their phone, but they never validated that with users in small, cheap experiments. The service shut down six months after launch.",
            takeaway:
              "No amount of capital or content can compensate for skipping the question 'is this a real problem people have?' — that question has to be answered before you commit.",
          },
        ],
      },
      {
        id: "2-2",
        moduleId: 2,
        title: "User Interview Fundamentals",
        content:
          "User interviews are the most powerful discovery tool available. A single well-conducted interview can reveal insights that months of analytics cannot.\n\nInterview structure (60 minutes):\n• Warm-up (5 min): Build rapport. Ask about their role, background.\n• Context (15 min): Understand their current workflow. \"Walk me through how you currently do X.\"\n• Deep dive (25 min): Explore pain points, workarounds, and unmet needs. \"What's the hardest part about that?\"\n• Wrap-up (10 min): Summarize what you heard. Ask if there's anything you missed.\n• Buffer (5 min): They often share the most valuable insight as they're leaving.\n\nKey principles:\n• Ask about past behavior, not future predictions (\"Tell me about the last time...\" not \"Would you use...\")\n• Follow the energy — when they get animated about something, go deeper\n• Silence is your friend — resist the urge to fill pauses\n• Never pitch your solution during an interview\n• Take verbatim notes — their exact words matter more than your interpretation\n\nHow many interviews? 5-8 interviews typically surface 80% of major themes. You'll know you've done enough when you stop hearing new information.",
        exercise:
          "Write 3 open-ended interview questions you could ask a user of your product (or a product you use) to understand their biggest pain points. Avoid yes/no questions and leading questions.",
        realWorldExamples: [
          {
            company: "Airbnb",
            title: "Flying to New York to meet hosts",
            story:
              "In 2009, Airbnb was stuck around $200/week in revenue. Paul Graham told Brian Chesky and Joe Gebbia to go meet their users. They flew to New York, stayed with hosts, and walked through listings with them. A recurring pattern emerged: the photos were terrible. They rented a camera, shot professional photos for free, and weekly revenue doubled within a month — the insight that eventually led to Airbnb's photography program.",
            takeaway:
              "The most valuable interview insight often comes from being physically present with the user, not from a Zoom script. Pay attention to what you see, not just what you hear.",
          },
          {
            company: "Intuit",
            title: "The first QuickBooks interview",
            story:
              "When Scott Cook was researching the small-business accounting market, he went to see how owners actually did their books. He watched a receptionist who had never used accounting software figure out how the prototype worked — and watched her get confused in exactly the places his team thought were 'obvious.' That session killed features Intuit was planning to build and reshaped QuickBooks' onboarding.",
            takeaway:
              "Interviews pair best with observation. 'Walk me through how you do this now' beats 'would you use a feature that does X?' every time.",
          },
        ],
      },
      {
        id: "2-3",
        moduleId: 2,
        title: "Other Discovery Methods",
        content:
          "Interviews are powerful but they're just one tool. Strong discovery triangulates insights from multiple sources.\n\nQuantitative data:\n• Product analytics (usage patterns, drop-off points, feature adoption)\n• Surveys (large-sample validation of qualitative findings)\n• A/B tests (behavioral evidence of preferences)\n• Support ticket analysis (frequency and severity of reported issues)\n\nQualitative research:\n• User interviews (deep individual understanding)\n• Usability testing (watch users attempt tasks with your product)\n• Contextual inquiry (observe users in their natural environment)\n• Diary studies (users log their experiences over days/weeks)\n\nMarket research:\n• Competitive analysis (what alternatives exist, where do they fall short)\n• Market sizing (how big is the opportunity)\n• Industry reports and trends\n• Expert interviews\n\nTriangulation: No single method gives you the full picture. The strongest insights come from seeing the same pattern across multiple methods. If your analytics show a drop-off, your interviews reveal confusion, and your competitor solves it differently — you have a strong signal.\n\nChoose methods based on what you need to learn, not what's easiest to do.",
        exercise:
          "For a problem your team is currently exploring (or a product improvement you'd like to make), design a mini discovery plan using one method from each category (quantitative, qualitative, market research). Explain what each method would tell you.",
        realWorldExamples: [
          {
            company: "Netflix",
            title: "A/B testing every thumbnail",
            story:
              "Netflix runs continuous A/B tests on the artwork shown for each title — sometimes a dozen variants per show. Their research found that the thumbnail is often the single biggest factor in whether a member clicks play, and different images perform better for different viewer clusters. 'Stranger Things' alone has had many different key art variations shown to different audiences.",
            takeaway:
              "Quantitative discovery can happen continuously in production. When every click is a data point, you can test hypotheses you'd never have time to interview your way through.",
          },
          {
            company: "Intuit",
            title: "Follow Me Home research",
            story:
              "Intuit's 'Follow Me Home' program, running since the 1980s, sends PMs and engineers into customers' homes and small businesses to watch them use the product in their real environment. Dozens of TurboTax and QuickBooks improvements — including the switch to a wizard-style interview flow — came from watching people fumble through tax prep on their kitchen table.",
            takeaway:
              "Contextual inquiry surfaces frictions users will never report in a survey, because they've already normalized them as 'just how it works.'",
          },
        ],
      },
    ],
    quiz: {
      moduleId: 2,
      questions: [
        {
          question: "What is the most common cause of product failure?",
          choices: [
            "Poor engineering quality",
            "Building the wrong thing (lack of discovery)",
            "Insufficient marketing",
            "Running out of funding",
          ],
          correctIndex: 1,
        },
        {
          question:
            "How many user interviews typically surface 80% of major themes?",
          choices: ["1-2", "5-8", "15-20", "30+"],
          correctIndex: 1,
        },
        {
          question: "What does 'triangulation' mean in discovery?",
          choices: [
            "Using three team members for every interview",
            "Seeing the same pattern across multiple research methods",
            "Running three A/B tests simultaneously",
            "Interviewing users, stakeholders, and engineers",
          ],
          correctIndex: 1,
        },
      ],
    },
    resources: [
      {
        type: "book",
        title: "Continuous Discovery Habits",
        author: "Teresa Torres",
        description:
          "A practical system for making discovery a weekly habit — covers interview techniques, opportunity mapping, and assumption testing.",
      },
      {
        type: "book",
        title: "The Mom Test",
        author: "Rob Fitzpatrick",
        description:
          "Short, actionable guide to asking questions that reveal real user needs instead of polite lies.",
      },
      {
        type: "book",
        title: "Just Enough Research",
        author: "Erika Hall",
        description:
          "A concise primer on research methods — when to use surveys, interviews, usability tests, and analytics.",
      },
      {
        type: "article",
        title: "The Discovery Coach Newsletter",
        author: "Teresa Torres (Product Talk)",
        description:
          "Weekly essays on discovery practices, with real-world examples of opportunity solution trees and experiment design.",
      },
    ],
  },
  {
    id: 3,
    title: "Prioritization",
    description:
      "Learn why prioritization is hard, master key frameworks, and communicate priorities effectively to your team.",
    color: "#81B29A",
    lessons: [
      {
        id: "3-1",
        moduleId: 3,
        title: "Why Prioritization is Hard",
        content:
          "Prioritization is the skill that separates good PMs from great ones. It's hard because it requires saying \"no\" (or \"not now\") to things that seem valuable.\n\nCommon prioritization traps:\n\n• HiPPO (Highest Paid Person's Opinion): The CEO wants it, so it goes to the top. This feels safe but often leads to a roadmap driven by one person's intuition rather than data and user needs.\n\n• Recency Bias: The last customer call, the latest support ticket, or yesterday's competitor launch feels more urgent than it is. Recent inputs get disproportionate weight.\n\n• Squeaky Wheel: The loudest customer or stakeholder gets their feature prioritized, regardless of whether it represents the broader user base.\n\n• Sunk Cost: \"We've already invested so much in this\" is never a reason to continue. Evaluate every investment based on future value, not past spend.\n\nWhy \"just do everything\" doesn't work:\n• Teams that try to do everything do nothing well\n• Context switching destroys engineering velocity\n• Without focus, you can't measure what's actually working\n• Users get confused by unfocused products\n\nThe goal isn't to find the \"right\" answer — it's to make defensible decisions that you can articulate and revisit.",
        exercise:
          "Think about the last feature your team prioritized. Which of the four traps (HiPPO, Recency, Squeaky Wheel, Sunk Cost) most influenced the decision? How would you make that decision differently?",
        realWorldExamples: [
          {
            company: "Coca-Cola",
            title: "New Coke, 1985",
            story:
              "Losing ground to Pepsi in blind taste tests, Coca-Cola reformulated its 99-year-old flagship and launched 'New Coke' in 1985. Internal taste tests with 200,000 people backed the decision. What the research didn't capture was the emotional attachment to the original recipe. Within 79 days, public backlash forced a reversal, and 'Coca-Cola Classic' returned to shelves.",
            takeaway:
              "Recency bias (the Pepsi Challenge) and an overconfident read of quantitative research can push a team to prioritize the wrong problem entirely.",
          },
          {
            company: "Microsoft",
            title: "Clippy's long goodbye",
            story:
              "Clippy, the Office Assistant introduced in 1997, was famously championed internally despite usability research showing users — especially women — found it intrusive and patronizing. The feature shipped over the objections of researchers, was widely mocked, and took until Office 2007 to fully remove. Microsoft later joked about it in their own marketing.",
            takeaway:
              "When leadership conviction overrides user research, you get HiPPO-driven prioritization. A clear framework and documented trade-offs make it much harder for those decisions to stick.",
          },
        ],
      },
      {
        id: "3-2",
        moduleId: 3,
        title: "Prioritization Frameworks",
        content:
          "Frameworks give you a structured way to compare options. No framework is perfect — the value is in forcing explicit trade-offs.\n\nRICE Scoring:\n• Reach: How many users will this impact in a given period?\n• Impact: How much will it impact each user? (Scored 1-3)\n• Confidence: How sure are you about these estimates? (Percentage)\n• Effort: How many person-months of work? (Lower is better)\n• Score = (Reach × Impact × Confidence) / Effort\n\nValue vs. Effort Matrix (2×2):\n• Plot features on a grid with Value (y-axis) and Effort (x-axis)\n• Quick Wins (high value, low effort) — do first\n• Big Bets (high value, high effort) — plan carefully\n• Fill-ins (low value, low effort) — do if time permits\n• Money Pit (low value, high effort) — avoid\n\nMoSCoW Method:\n• Must have: Non-negotiable for this release\n• Should have: Important but not critical\n• Could have: Nice to have\n• Won't have: Explicitly out of scope (this time)\n\nThe best PMs don't rely on a single framework. They use frameworks to structure thinking, then apply judgment.",
        exercise:
          "Take 5 features or tasks on your team's backlog (real or hypothetical). Score them using RICE. Which one scores highest? Does it match your intuition? If not, what does the disconnect tell you?",
        realWorldExamples: [
          {
            company: "Intercom",
            title: "Where RICE actually came from",
            story:
              "Sean McBride, then a PM at Intercom, invented RICE to bring structure to a backlog where every idea felt 'high impact.' The team had been arguing about what to build next; McBride wanted a shared scoring method that could be calculated on the back of an envelope. He published the framework on Intercom's blog in 2016, and it spread across the industry because it forced teams to separate confidence from impact — the two things they were quietly conflating.",
            takeaway:
              "Frameworks don't need to be fancy to be useful. RICE caught on because it asks four simple questions that stop a team from fooling itself.",
          },
          {
            company: "Basecamp",
            title: "Shape Up's fixed appetite",
            story:
              "Basecamp's Shape Up process (from Ryan Singer) flips RICE on its head: instead of scoring effort, the team picks an 'appetite' upfront — usually 2 or 6 weeks — and then decides what scope fits. If the work can't be shaped into that budget, it gets dropped rather than stretched. The betting table meets each cycle to pick pitches that fit the appetite.",
            takeaway:
              "Not every team needs RICE. Sometimes the most effective prioritization constraint is 'how much time is this problem worth?' and forcing scope to fit.",
          },
        ],
      },
      {
        id: "3-3",
        moduleId: 3,
        title: "Communicating Priorities",
        content:
          "A prioritization decision is only as good as your ability to communicate it. The most rigorous RICE scoring is useless if stakeholders don't understand or trust it.\n\nThe Now / Next / Later framework:\n• Now: What we're building this sprint/cycle. Committed, in progress.\n• Next: What we're planning for the following cycle. Scoped, estimated, ready to go.\n• Later: Validated ideas we intend to pursue, but haven't committed to timing.\n\nThis is more effective than a Gantt chart or date-driven roadmap because it communicates intent without creating false precision about dates.\n\nSaying \"no\" effectively:\n• Acknowledge the value: \"I agree this is important.\"\n• Share the trade-off: \"If we do X, we'd need to delay Y.\"\n• Show the framework: \"Here's how we scored it against other options.\"\n• Offer an alternative: \"We could do a lighter version, or revisit it in Q3.\"\n\nStakeholder alignment tactics:\n• Share your prioritization criteria before sharing decisions\n• Invite stakeholders into the scoring process\n• Keep a public \"parking lot\" of deferred ideas (so they're not forgotten)\n• Review and re-prioritize regularly — priorities change as you learn more",
        exercise:
          "Take your team's current work and organize it into Now / Next / Later buckets. For one item you'd move to \"Later,\" practice writing a 2-3 sentence explanation of why.",
        realWorldExamples: [
          {
            company: "Apple",
            title: "Steve Jobs's 2x2 in 1997",
            story:
              "When Jobs returned to Apple in 1997, the company had a sprawling product line: dozens of Macs, printers, Newtons, servers. In a now-famous meeting, he drew a 2x2 on a whiteboard — consumer vs. pro, desktop vs. portable — and declared Apple would make one great product in each quadrant. Everything else was killed. The resulting focus produced the iMac and, eventually, the resources for the iPod.",
            takeaway:
              "Communicating a priority is often an act of subtraction. A single 2x2 drawn in public can do more to align a team than a 40-slide roadmap deck.",
          },
          {
            company: "Amazon",
            title: "The six-pager instead of decks",
            story:
              "Amazon famously banned PowerPoint for internal decision meetings; Jeff Bezos required six-page narrative memos read silently at the start of the meeting. The format forces authors to articulate trade-offs, context, and reasoning in complete sentences — and makes it much harder to hide behind bullet points. Product priorities at Amazon get defended in prose.",
            takeaway:
              "How you communicate priorities shapes how rigorously you think about them. Writing the argument out long-form exposes weak reasoning that bullets would hide.",
          },
        ],
      },
    ],
    quiz: {
      moduleId: 3,
      questions: [
        {
          question:
            "Which prioritization trap involves giving disproportionate weight to recent inputs?",
          choices: [
            "HiPPO",
            "Sunk Cost",
            "Recency Bias",
            "Squeaky Wheel",
          ],
          correctIndex: 2,
        },
        {
          question: "In the Value vs. Effort matrix, which quadrant should you do first?",
          choices: [
            "Big Bets (high value, high effort)",
            "Quick Wins (high value, low effort)",
            "Fill-ins (low value, low effort)",
            "Money Pit (low value, high effort)",
          ],
          correctIndex: 1,
        },
        {
          question:
            "What are the three time horizons in the Now / Next / Later framework?",
          choices: [
            "Today, Tomorrow, Next Week",
            "Sprint, Quarter, Year",
            "Current cycle, next cycle, validated but uncommitted",
            "Urgent, Important, Nice-to-have",
          ],
          correctIndex: 2,
        },
      ],
    },
    resources: [
      {
        type: "book",
        title: "Essentialism: The Disciplined Pursuit of Less",
        author: "Greg McKeown",
        description:
          "A mindset book about ruthless prioritization — why doing less (but better) produces greater results.",
      },
      {
        type: "book",
        title: "Intercom on Product Management",
        author: "Intercom (Des Traynor et al.)",
        description:
          "Concise, opinionated essays on saying no, scoping features, and using frameworks to make trade-offs explicit.",
      },
      {
        type: "article",
        title: "RICE: Simple Prioritization for Product Managers",
        author: "Sean McBride (Intercom)",
        description:
          "The original essay introducing the RICE scoring framework — with worked examples and common pitfalls.",
      },
      {
        type: "article",
        title: "The Art of Saying No",
        author: "Lenny Rachitsky (Lenny's Newsletter)",
        description:
          "How top PMs decline requests without burning bridges, including scripts and frameworks for stakeholder conversations.",
      },
    ],
  },
  {
    id: 4,
    title: "Metrics & Outcomes",
    description:
      "Learn the difference between outputs and outcomes, how to set OKRs, and how to make data-informed decisions.",
    color: "#F2CC8F",
    lessons: [
      {
        id: "4-1",
        moduleId: 4,
        title: "Outputs vs. Outcomes",
        content:
          "The most important mindset shift in product management is moving from outputs (what you build) to outcomes (what changes as a result).\n\nOutputs are the things you ship:\n• Features, pages, APIs, bug fixes\n• Measurable: \"We shipped 12 features this quarter\"\n• Under your control\n\nOutcomes are the changes in user behavior or business results:\n• Increased retention, reduced support tickets, higher conversion\n• Measurable: \"30-day retention improved by 8%\"\n• Influenced by you, but not fully controlled\n\nWhy outcomes matter more:\n• You can ship 50 features and move no metrics (busy but not effective)\n• A single well-targeted change can transform a business metric\n• Outcomes force you to validate that your work actually matters\n\nThe trap: Teams that measure outputs feel productive but may not be creating value. Teams that measure outcomes sometimes ship less but create more impact.\n\nHow to shift to outcomes:\n1. For every feature, ask: \"What behavior change will this create?\"\n2. Define the success metric before you build\n3. Measure after launch — did the outcome happen?\n4. If not, diagnose why and iterate (don't just move to the next feature)",
        exercise:
          "Take a recent feature your team shipped (or is planning). What was the output? What was the intended outcome? How would you measure whether the outcome was achieved?",
        realWorldExamples: [
          {
            company: "Facebook",
            title: "7 friends in 10 days",
            story:
              "Chamath Palihapitiya's growth team at Facebook famously stopped chasing vanity metrics and identified a single activation outcome: a new user reaching 7 friends within 10 days was dramatically more likely to be retained long-term. Every feature — the People You May Know sidebar, contact imports, friend suggestions — was evaluated against whether it moved that outcome, not whether it shipped on time.",
            takeaway:
              "A well-chosen outcome metric turns 'we built a lot of features' into 'did users actually hit the behavior that predicts retention?' — a completely different conversation.",
          },
          {
            company: "Microsoft",
            title: "Killing the features-shipped scoreboard",
            story:
              "Satya Nadella has written and spoken about how, early in his tenure as CEO, Microsoft teams were measured heavily on outputs — lines of code, features shipped, bug counts. The shift to measuring outcomes like monthly active usage of Office 365 and Teams changed which projects got funded and which got cut. It also changed how PMs talked about their work in reviews.",
            takeaway:
              "What you measure is what your organization builds. Moving from output to outcome isn't just a mindset change — it reshapes incentives across the whole company.",
          },
        ],
      },
      {
        id: "4-2",
        moduleId: 4,
        title: "OKRs and Goal Setting",
        content:
          "OKRs (Objectives and Key Results) are the most widely used goal-setting framework in product organizations. They connect high-level ambition to measurable results.\n\nStructure:\n• Objective: Qualitative, inspirational, time-bound. Answers \"Where do we want to go?\"\n• Key Results (2-4 per Objective): Quantitative, specific, measurable. Answer \"How will we know we're getting there?\"\n\nExample:\n• Objective: Make onboarding so smooth that users reach value in their first session\n  - KR1: Increase day-1 activation rate from 40% to 65%\n  - KR2: Reduce median time-to-first-value from 12 minutes to 5 minutes\n  - KR3: Decrease onboarding support tickets by 50%\n\nCommon mistakes:\n• KRs that are really tasks (\"Launch new onboarding flow\" is an output, not a key result)\n• Too many OKRs (3 objectives with 3 KRs each is the sweet spot)\n• Setting KRs you're 100% confident you'll hit (good KRs should be ambitious — 70% achievement is often the target)\n• Not reviewing them regularly (OKRs need weekly or biweekly check-ins)\n\nOKRs vs. KPIs: KPIs are ongoing health metrics you always monitor (uptime, NPS, revenue). OKRs are time-bound goals that focus effort on specific improvements. They complement each other.",
        exercise:
          "Write one Objective and 2-3 Key Results for your team or product. Make sure the Objective is qualitative and inspiring, and each KR is quantitative with a specific target.",
        realWorldExamples: [
          {
            company: "YouTube",
            title: "1 billion hours watched per day",
            story:
              "In 2012, YouTube's leadership — including engineering lead Cristos Goodrow — set a multi-year OKR: reach 1 billion hours of watch time per day. At the time YouTube was at roughly 100 million. The team deliberately picked watch time (an outcome) over views (an output prone to clickbait), and it drove years of investment in recommendations, longer-form content, and mobile. They hit the goal in 2016.",
            takeaway:
              "Great Key Results are ambitious enough to be scary, long enough to be strategic, and specific enough that nobody can fake progress against them.",
          },
          {
            company: "Google",
            title: "Adopting OKRs from Intel",
            story:
              "John Doerr brought OKRs to Google in 1999 when the company had about 40 employees, having learned the system from Andy Grove at Intel. Larry and Sergey adopted it, and every Google team has used OKRs every quarter since. Doerr's book Measure What Matters documents specific Google OKRs — including early Chrome goals like hitting 20 million active users — and shows how ambitious 70%-achievement targets became the cultural norm.",
            takeaway:
              "OKRs aren't just a goal-setting template; they're a ritual. The weekly check-ins and quarterly grading are what actually make them work.",
          },
        ],
      },
      {
        id: "4-3",
        moduleId: 4,
        title: "Data-Informed Decision Making",
        content:
          "The best PMs are data-informed, not data-driven. Data is a powerful input, but it doesn't make decisions — you do.\n\nThe North Star Metric:\nA single metric that captures the core value your product delivers to users. Everything the team does should ultimately connect back to this metric.\n\n• Examples: Spotify → time spent listening; Airbnb → nights booked; Slack → messages sent in the first 7 days\n• The North Star has input metrics — the levers you can pull to influence it\n• Example: Slack's North Star (messages sent) ← input metrics: teams created, users invited per team, channels created\n\nBeing data-informed means:\n• Using data to identify problems and opportunities\n• Using data to evaluate solutions after shipping\n• Combining quantitative data with qualitative insights\n• Acknowledging when data is insufficient and using judgment\n\nBeing data-driven (the trap) means:\n• Only building things you can A/B test\n• Ignoring qualitative signals that don't show up in dashboards\n• Optimizing local metrics at the expense of the overall experience\n• Letting metrics make decisions instead of informing them\n\nThe framework: Data tells you what is happening. Research tells you why. Judgment decides what to do about it.",
        exercise:
          "Identify the North Star Metric for your product (or a product you use frequently). Then identify 2-3 input metrics — the specific levers that influence the North Star.",
        realWorldExamples: [
          {
            company: "Booking.com",
            title: "Over 1,000 experiments in flight",
            story:
              "Booking.com is one of the most experiment-driven companies in the world. At any given moment, more than 1,000 A/B tests are running on the site. But what's often missed is that their product leaders openly say most tests fail, and that strong judgment — not the raw data — decides which experiments to run and which results to trust. Data informs; it doesn't replace the PM.",
            takeaway:
              "Being data-informed means having the discipline to run experiments and the judgment to interpret them. A dashboard full of green wins without a thesis is still bad product management.",
          },
          {
            company: "Netflix",
            title: "The North Star of 'engaged hours'",
            story:
              "Netflix deliberately chose 'engaged viewing hours per member' as a core metric instead of subscribers or logins. The reasoning: a subscriber who doesn't watch is a canceler in waiting, and login count is easily gamed. Every team's input metrics — new releases, personalization quality, onboarding flow, autoplay — trace back to whether they move engaged hours.",
            takeaway:
              "A good North Star Metric is the one you'd still be proud of if it were the only thing on your dashboard. It forces every feature team into the same conversation.",
          },
        ],
      },
    ],
    quiz: {
      moduleId: 4,
      questions: [
        {
          question: "What is the key difference between outputs and outcomes?",
          choices: [
            "Outputs are harder to measure than outcomes",
            "Outputs are what you ship; outcomes are the resulting behavior changes",
            "Outcomes are set by leadership; outputs are set by the team",
            "There is no meaningful difference",
          ],
          correctIndex: 1,
        },
        {
          question:
            "What is a common mistake when writing OKR Key Results?",
          choices: [
            "Making them too quantitative",
            "Writing tasks instead of measurable results",
            "Having too few per Objective",
            "Making them too ambitious",
          ],
          correctIndex: 1,
        },
        {
          question: "What does a North Star Metric represent?",
          choices: [
            "The company's revenue target",
            "The single metric capturing core value delivered to users",
            "The most important KPI for investors",
            "The team's quarterly OKR",
          ],
          correctIndex: 1,
        },
      ],
    },
    resources: [
      {
        type: "book",
        title: "Measure What Matters",
        author: "John Doerr",
        description:
          "The foundational book on OKRs — includes case studies from Google, Intel, and the Gates Foundation on goal-setting that drives results.",
      },
      {
        type: "book",
        title: "Lean Analytics",
        author: "Alistair Croll & Benjamin Yoskovitz",
        description:
          "How to pick the right metric for your stage of growth, avoid vanity metrics, and build a data-informed culture.",
      },
      {
        type: "book",
        title: "Outcomes Over Output",
        author: "Josh Seiden",
        description:
          "A short, focused read on shifting teams from feature factories to outcome-driven product development.",
      },
      {
        type: "article",
        title: "North Star Metric Playbook",
        author: "Amplitude",
        description:
          "A comprehensive guide to identifying and using a North Star Metric, with examples from top product companies.",
      },
    ],
  },
  {
    id: 5,
    title: "Strategy & Roadmapping",
    description:
      "Learn the foundations of product strategy, how to build effective roadmaps, and how to align stakeholders.",
    color: "#6A85B6",
    lessons: [
      {
        id: "5-1",
        moduleId: 5,
        title: "Product Strategy Basics",
        content:
          "Strategy is a set of focused choices about where to play and how to win. It's not a plan — it's a framework for making consistent decisions.\n\nStrategy answers four questions:\n1. What is our winning aspiration? The purpose that inspires and guides.\n2. Where will we play? Which markets, segments, and geographies to focus on (and which to ignore).\n3. How will we win? The specific advantage or approach that differentiates us.\n4. What capabilities do we need? The skills, technology, and resources required.\n\nGood strategy vs. bad strategy:\n• Good strategy involves trade-offs. If your strategy doesn't exclude anything, it's not a strategy.\n• Bad strategy is a list of goals disguised as strategy (\"We will grow revenue 30% and expand to 5 new markets\").\n• Good strategy is specific enough that team members can use it to make daily decisions without escalating.\n\nProduct strategy connects to company strategy:\n• Company strategy defines the overall direction\n• Product strategy defines how the product contributes to that direction\n• Feature-level decisions should trace back to product strategy\n\nIf you can't explain how a feature connects to your strategy, either the feature or the strategy needs work.",
        exercise:
          "Answer the four strategy questions for your product or team. Be specific — if your answers could apply to any company, they're not focused enough.",
        realWorldExamples: [
          {
            company: "Southwest Airlines",
            title: "What Southwest decided NOT to do",
            story:
              "Southwest's strategy is one of Michael Porter's canonical examples because of what it excludes. No assigned seats. No meals. No baggage transfers to other airlines. No hub-and-spoke routes. No first class. Each exclusion lets Southwest turn planes around in under 20 minutes — roughly half the industry average — which is the real engine behind its cost advantage. Competitors that tried to copy pieces of the playbook (Delta Song, United Ted) failed because they couldn't match the exclusions.",
            takeaway:
              "If your strategy doesn't tell the team what to say no to, it's not a strategy. Southwest's power comes from a set of locked-in trade-offs, not a feature list.",
          },
          {
            company: "Netflix",
            title: "Killing DVDs to save the company",
            story:
              "In 2007, Netflix's DVD-by-mail business was still growing and profitable. Reed Hastings and the leadership team chose to cannibalize it by investing heavily in streaming, then in original content starting with House of Cards in 2013. The 2011 'Qwikster' stumble cost them 800,000 subscribers, but the underlying strategic choice — streaming-first, then originals — is what turned Netflix into a media company.",
            takeaway:
              "Real strategy often hurts in the short term. Playing to win means being willing to burn down a profitable business to be in the right one five years out.",
          },
        ],
      },
      {
        id: "5-2",
        moduleId: 5,
        title: "Roadmapping",
        content:
          "A roadmap is a communication tool, not a project plan. Its purpose is to align the team and stakeholders on what you're building and why — without creating false precision about exactly when.\n\nThe Now / Next / Later roadmap:\n• Now: Actively being built. High confidence. Specific deliverables.\n• Next: Planned for the near future. Medium confidence. Defined themes or features.\n• Later: On the radar. Lower confidence. Broad themes or problem areas.\n\nThis format is preferred over timeline-based roadmaps because:\n• It avoids date commitments that create sandbagging or death marches\n• It communicates priority and sequence without false precision\n• It's easy to update as you learn more\n• It forces honest conversations about confidence levels\n\nWhat goes on a roadmap:\n• Themes or problems to solve (preferred over feature names)\n• The outcome you expect from each item\n• Rough effort sizing (S/M/L)\n• Dependencies or risks\n\nWhat doesn't go on a roadmap:\n• Exact dates (unless committed to external stakeholders)\n• Implementation details\n• Bug fixes and tech debt (track separately)\n\nReview cadence: Revisit the roadmap monthly or quarterly. It should evolve as you learn.",
        exercise:
          "Create a Now / Next / Later roadmap for your product with 2-3 items in each column. For each item, write a one-sentence outcome statement (what changes for users or the business).",
        realWorldExamples: [
          {
            company: "GitHub",
            title: "A public roadmap on GitHub",
            story:
              "GitHub publishes its product roadmap as a public repository, with issues grouped by 'Shipped,' 'Rolling out,' 'Later,' etc. Each item links to a discussion where customers can comment. The format deliberately avoids committing to quarters for Later items, and the team updates it as things move — sometimes removing items that no longer make sense.",
            takeaway:
              "A roadmap with Now/Next/Later buckets and linked discussions can scale all the way to a public artifact. The key is framing it as intent, not a contract.",
          },
          {
            company: "Basecamp",
            title: "No roadmap at all",
            story:
              "Basecamp (Shape Up) doesn't maintain a traditional roadmap. Every six weeks, leadership holds a 'betting table' and picks a handful of pitches to build in the next cycle. Nothing is promised beyond the current cycle. Jason Fried has argued long roadmaps are fiction, and the company has shipped Basecamp 3, Hey, and Basecamp 4 this way.",
            takeaway:
              "Now/Next/Later is one option on a spectrum. Some teams deliberately communicate only 'Now' to avoid the implicit commitments that longer horizons create.",
          },
        ],
      },
      {
        id: "5-3",
        moduleId: 5,
        title: "Stakeholder Alignment",
        content:
          "Stakeholders are anyone who has a vested interest in your product's success — and the ability to influence its direction. Managing them well is as important as managing the product itself.\n\nThe Influence × Interest matrix:\n• High influence, high interest (Manage closely): Senior leaders, key customers, department heads who depend on your product. Meet regularly, involve in key decisions.\n• High influence, low interest (Keep satisfied): Executives who care about results but not details. Give concise updates, flag risks early.\n• Low influence, high interest (Keep informed): Power users, subject matter experts. Great source of feedback, but don't let them drive strategy.\n• Low influence, low interest (Monitor): Peripheral stakeholders. Occasional updates are sufficient.\n\nAlignment tactics:\n• Pre-wire important decisions: Share your thinking 1:1 with key stakeholders before a group meeting. Nobody likes surprises.\n• Speak their language: Engineers want technical details. Executives want business impact. Designers want user impact. Adapt your message.\n• Create artifacts: Written roadmaps, strategy docs, and decision logs reduce misalignment because everyone reads the same thing.\n• Disagree and commit: When stakeholders disagree, drive to a decision. Document the reasoning. Move forward. Relitigating hurts more than a suboptimal choice.\n\nThe PM's job is to build enough trust that stakeholders delegate product decisions to you — and enough transparency that they feel informed.",
        exercise:
          "Map 4-6 stakeholders in your organization to the Influence × Interest matrix. For the \"Manage closely\" quadrant, what is one specific action you would take this week to strengthen alignment?",
        realWorldExamples: [
          {
            company: "Amazon",
            title: "Silent reading of the six-pager",
            story:
              "Amazon's product review meetings begin with 20 minutes of silent reading — everyone, including Bezos, reads the six-page memo before discussion. This format forces alignment up front: there are no slides to hide behind, and stakeholders all engage with the same written argument. Bezos has said the approach surfaces disagreements earlier and makes meetings dramatically more productive.",
            takeaway:
              "Stakeholder alignment is often a writing problem. If the argument only works when you're in the room narrating it, the reasoning probably isn't solid enough.",
          },
          {
            company: "Pixar",
            title: "Braintrust candor",
            story:
              "Pixar's Braintrust — a rotating group of directors and writers who review films-in-progress — is governed by two rules: members give candid feedback, and the filmmaker isn't required to take any of it. Ed Catmull (in Creativity, Inc.) credits this structure with saving Toy Story 2, which was nearly a disaster before the Braintrust intervened. The separation between 'strong feedback' and 'decision rights' is what makes stakeholders willing to share hard truths.",
            takeaway:
              "Alignment doesn't mean consensus. The PM owns the decision; stakeholders own the context and the candor. Making that split explicit reduces political fights.",
          },
        ],
      },
    ],
    quiz: {
      moduleId: 5,
      questions: [
        {
          question:
            "What makes a product strategy 'good' according to the lesson?",
          choices: [
            "It includes revenue targets",
            "It involves trade-offs and exclusions",
            "It covers all possible markets",
            "It has a detailed timeline",
          ],
          correctIndex: 1,
        },
        {
          question:
            "Why is a Now/Next/Later roadmap preferred over a timeline-based roadmap?",
          choices: [
            "It's easier to create",
            "It avoids false precision about dates while communicating priority",
            "Executives prefer it",
            "It includes more detail",
          ],
          correctIndex: 1,
        },
        {
          question:
            "In the Influence × Interest matrix, which quadrant should you 'manage closely'?",
          choices: [
            "High influence, low interest",
            "Low influence, high interest",
            "High influence, high interest",
            "Low influence, low interest",
          ],
          correctIndex: 2,
        },
      ],
    },
    resources: [
      {
        type: "book",
        title: "Good Strategy Bad Strategy",
        author: "Richard Rumelt",
        description:
          "The essential book on what strategy actually is — and why most 'strategies' are just wish lists. Builds the diagnosis → guiding policy → coherent action framework.",
      },
      {
        type: "book",
        title: "Playing to Win: How Strategy Really Works",
        author: "A.G. Lafley & Roger Martin",
        description:
          "Introduces the five strategic choices framework (winning aspiration, where to play, how to win) used in the lesson.",
      },
      {
        type: "book",
        title: "Escaping the Build Trap",
        author: "Melissa Perri",
        description:
          "How to move from roadmaps full of features to outcome-driven strategy and roadmapping that connects to business results.",
      },
      {
        type: "article",
        title: "How to Build Your Product Roadmap",
        author: "Lenny Rachitsky (Lenny's Newsletter)",
        description:
          "A practical guide to Now/Next/Later roadmaps with real examples, templates, and advice on stakeholder buy-in.",
      },
    ],
  },
];
