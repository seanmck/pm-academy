import type { Course } from "../types.js";

export const GTM_AND_LAUNCHES: Course = {
  id: "gtm-and-launches",
  title: "Go-to-Market & Product Launches",
  description:
    "Plan, position, and ship launches that actually move the needle — from pre-launch beta through post-launch iteration.",
  color: "#8B5E83",
  category: "Go-to-Market",
  order: 5,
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
            "The four components of GTM — audience, positioning, channels, timing — and where it sits between product strategy and launch execution.",
          content:
            "Go-to-market (GTM) is the bridge between \"built\" and \"adopted.\" It's the set of choices about who you're selling to, what you're telling them, where you're reaching them, and when you're doing it. Without GTM, even the best product ships to silence.\n\nGTM is not product strategy, and it's not launch execution — it sits between them:\n• Product strategy decides what to build and why.\n• GTM decides how the built thing reaches the people who need it.\n• Launch execution is the concrete plan to make the GTM strategy happen on a specific date.\n\nThe four components of a GTM plan:\n1. Audience: Who exactly is this for? Not \"everyone who could benefit\" — the specific segment that will adopt first and tell others.\n2. Positioning and message: What is this, why does it matter, and why now?\n3. Channels: Where will the audience encounter it? Product surfaces, email, sales, partners, press, community, paid.\n4. Timing: When does it ship, in what sequence, and how does it coordinate with other moves?\n\nWhy PMs who ignore GTM ship features nobody uses: engineering can build a technically excellent feature, but if no one knows it exists, if users don't understand what it's for, or if sales can't explain it to prospects, the feature effectively doesn't exist. The best PMs treat GTM as part of the product, not a hand-off.\n\nA useful test: before you start building, can you answer \"who will adopt this first, how will they discover it, and what will they say when they see it?\" If not, your GTM is underdeveloped.",
          exercise:
            "Pick a feature your team has shipped recently. Write one-sentence answers for each of the four GTM components (audience, positioning, channels, timing). Which component was weakest, and what did that cost you?",
        },
        {
          id: "gtm-and-launches:1-2",
          moduleId: 1,
          title: "The PM / PMM Partnership",
          summary:
            "Who owns what between PM and PMM, the shared territory to negotiate per launch, and how to operate when you don't have a PMM at all.",
          content:
            "Product Marketing Managers (PMMs) are the PM's closest partner on GTM. When the partnership works, launches feel coordinated and professional. When it doesn't, you get features with no audience or marketing campaigns for things that don't solve real problems.\n\nThe clean division of responsibilities:\n\nPM owns:\n• The problem being solved\n• The solution design and scope\n• Engineering execution and quality\n• Product success metrics (activation, retention, usage)\n\nPMM owns:\n• Market and competitive analysis\n• Positioning and messaging\n• Launch planning and tiering\n• Sales enablement and content\n• Launch success metrics (awareness, pipeline, adoption velocity)\n\nShared territory (negotiate per launch):\n• Pricing and packaging\n• Target audience definition\n• Beta program design\n• Success metrics that cross product and marketing\n\nWhen the PM-PMM partnership works well, you co-develop the narrative early. The positioning work starts when the problem is defined, not when the feature is code-complete. PMMs are not \"the people who write the blog post\" — they're the people who make sure the right people understand why the product matters.\n\nWhat to do when you don't have a PMM: many PMs operate without dedicated PMM support, especially at early-stage companies. In that case, you own both seats. Block time explicitly for positioning work — treat it like a separate job, not an afterthought to the engineering work. The most common mistake is assuming \"I'll figure out messaging closer to launch\" and then running out of time.\n\nA good signal that the partnership is broken: the PMM learns about the feature at code-freeze and is suddenly asked to write a launch plan in a week. This always produces weak launches.",
          exercise:
            "Draw a simple two-column table: PM responsibilities and PMM responsibilities. Fill it in for your current team (or a team you work with). Identify one item that's currently in the wrong column or falling through the cracks.",
        },
        {
          id: "gtm-and-launches:1-3",
          moduleId: 1,
          title: "GTM Motions: PLG, Sales-Led, and Hybrid",
          summary:
            "How the same feature launches completely differently across PLG, sales-led, and hybrid motions — and why mismatching the motion sinks the launch.",
          content:
            "The GTM motion is the primary way your company acquires, converts, and expands customers. It shapes every launch decision — which channels to use, who writes the message, what metrics matter, and how much marketing support you get.\n\nProduct-Led Growth (PLG):\nThe product itself is the primary acquisition and conversion channel. Users sign up, experience value, and upgrade without ever talking to a salesperson.\n• Examples: Figma, Notion, Calendly, Linear\n• Launch characteristics: in-product announcements, changelog-driven, community-heavy, focus on activation metrics, usually self-serve pricing\n• PM's role in launches: instrumenting activation funnels, designing first-run experiences, writing in-product copy\n\nSales-Led Growth (SLG):\nHumans close deals. The product supports the pitch but doesn't replace it. Deal cycles are long, contracts are large, and the buyer is usually not the end user.\n• Examples: Salesforce, Workday, most enterprise infrastructure\n• Launch characteristics: sales enablement first, analyst briefings, field events, case studies, gated content, pipeline-driven metrics\n• PM's role in launches: training sales, building demo environments, writing battlecards, supporting strategic deals\n\nHybrid (PLG + SLG):\nSelf-serve motion funnels into sales-assisted expansion. Users start free, adopt individually, then sales comes in when the account is ready for an enterprise tier.\n• Examples: Slack, Atlassian, Datadog, Dropbox\n• Launch characteristics: dual messaging (bottoms-up adoption + top-down enterprise value), product-qualified leads (PQLs), tight PM-PMM-sales alignment\n• PM's role in launches: both ends — in-product activation *and* enterprise narrative support\n\nWhy the motion matters for launches: the same feature launches completely differently depending on the motion. A new integration in a PLG company might be an in-product banner and a changelog post. The same integration in a sales-led company might be a partner press release, a field event, and three weeks of sales enablement. If you launch with the wrong motion, you either underinvest (PLG-style launch in a sales-led company) or overinvest and look tone-deaf (enterprise-style launch in a self-serve product).\n\nKnow your motion before you plan the launch.",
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
            "April Dunford's five-component positioning framework, and why almost every 'launch that feels off' traces back to weak positioning rather than weak execution.",
          content:
            "Positioning is the act of deliberately defining how your product is the best in the world at delivering something a well-defined group of customers cares a lot about. April Dunford's framework is the most widely used in the industry, and it has five components:\n\n1. Competitive alternatives: What would your customers do if your product didn't exist? This is rarely \"another tool like yours\" — often it's a spreadsheet, a manual process, or nothing at all. Get this wrong and every other component is wrong.\n\n2. Unique attributes: What does your product have that the alternatives don't? Be specific and factual — features, capabilities, or design choices, not vibes.\n\n3. Value (and proof): What benefit do those attributes deliver? Every attribute maps to a value, and every value should be provable.\n\n4. Target customer characteristics: Who cares enough about those values to buy? Not demographics — buying triggers and characteristics that predict they'll value what you do.\n\n5. Market category: The frame of reference that helps customers understand what you are. Pick the category that makes your strengths look like must-haves and competitors' strengths look irrelevant.\n\nWhy positioning comes first: every downstream GTM decision — messaging, channels, pricing, sales enablement, launch tactics — is derived from positioning. If the positioning is weak or unclear, everything built on top wobbles. Launches that \"feel off\" almost always trace back to positioning problems, not execution problems.\n\nPositioning is not a tagline. A tagline is a polished surface expression of positioning, but the positioning work is the thinking that happens before you ever write copy. The output of positioning is usually a one- or two-page internal document, not a billboard.\n\nPositioning is reversible but expensive to change. Teams that skip it ship fast initially but pay a heavy tax later when they realize nobody understands what they do. It's much cheaper to do positioning work before launch than after.",
          exercise:
            "For your product, write a one-sentence answer to each of Dunford's five components. Which one was hardest to answer clearly? That's the component most likely to be dragging your GTM down.",
        },
        {
          id: "gtm-and-launches:2-2",
          moduleId: 2,
          title: "Writing Clear Messaging",
          summary:
            "The headline → subhead → pillars → proof hierarchy, and the principles — write for scanners, lead with value, use the customer's words — that make messaging land.",
          content:
            "Once positioning is decided, messaging is the work of expressing it in language the audience actually reads. Good messaging is ruthlessly audience-shaped — the same positioning produces different messaging for developers vs. CFOs vs. end users.\n\nThe messaging hierarchy:\n• Headline: A single sentence that tells the reader what this is and why they should care. If they read only this, they should get the main point.\n• Subhead: One or two sentences that expand on the headline and qualify the audience.\n• Pillars (usually 3): The three core value propositions that support the headline. Each pillar is a mini-argument.\n• Proof points: Evidence for each pillar — metrics, customer quotes, demos, benchmarks.\n\nPrinciples for writing messaging that works:\n• Write for scanners, not readers. 90% of your audience will read the headline and skim everything else. Optimize for skimmability.\n• Lead with the value, not the mechanism. Users care about the outcome, not the technology.\n• Use the customer's words, not yours. The language your users use in interviews and support tickets is more persuasive than the language your team uses internally.\n• Cut every word you can. Length correlates inversely with impact in messaging. The first draft is always too long.\n• Be specific. \"Faster\" is weak. \"10x faster than X\" is strong. \"Trusted by thousands\" is weak. \"Used by 40% of the Fortune 500\" is strong.\n\nTesting messaging before you ship it:\n• Show it to people outside your team and ask them to explain back what the product does. If they can't, the messaging is failing.\n• Test competing variants with a small audience (ads, landing pages, sales calls) before committing.\n• Watch for \"the glaze\": the moment in a conversation when the listener's eyes disengage. That's where your message lost them.\n\nMessaging is never finished. It evolves as you learn what lands and what doesn't. Treat the launch as the beginning of messaging iteration, not the end.",
          exercise:
            "Take your product's current headline. Show it to someone unfamiliar with your product and ask them to explain what the product does and who it's for. Note where they struggled. Rewrite the headline to fix the weakest part.",
        },
        {
          id: "gtm-and-launches:2-3",
          moduleId: 2,
          title: "Differentiation and Competitive Framing",
          summary:
            "Three strategies for engaging competitors — name them, reference the category, or create a new one — and how to avoid the me-too trap.",
          content:
            "Every product exists in a competitive landscape, and every positioning decision implicitly takes a stance on competitors. The question is not whether to engage competitively — it's how.\n\nThree strategies for competitive framing:\n\n1. Name them directly: Most common in sales-led enterprise contexts, where buyers are actively comparing and battlecards are expected. Risk: it gives competitors airtime and can feel defensive.\n\n2. Reference the category: \"Unlike traditional CRMs...\" or \"Most tools in this space...\" This lets you critique the competitor's approach without elevating them. Usually the best default for launch messaging.\n\n3. Create a new category: Reframe the market so competitors are in a different category entirely. This is the hardest move but also the most defensible when it works. Examples: Salesforce created \"cloud CRM\" to make Siebel look legacy. HubSpot created \"inbound marketing\" to make outbound look crude.\n\nCategory creation vs. category comparison — when to pick each:\n• Create a category when your product's unique attributes don't fit neatly into an existing category, and the existing category is crowded or commoditized.\n• Compare within a category when buyers already know what they're shopping for and you need to win on specific dimensions.\n• Creating a category is more work but gives you pricing power, differentiation, and category leadership. Comparing is faster and gets you into consideration sets immediately.\n\nThe me-too trap: if your positioning sounds like a slightly better version of a competitor, you've lost. Buyers don't switch for \"slightly better\" — they switch for \"10x better at the thing I care most about.\" If you can't articulate a dimension where you're dramatically better (not just different), your positioning is underbaked.\n\nThe integrity rule: never lie about competitors. Inaccurate battlecards and misleading comparisons destroy trust when buyers fact-check. Win on real differences or don't mention the competitor at all.",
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
            "The three-tier launch model — major, moderate, minor — and the questions that decide which tier a launch deserves, plus why over-launching erodes everything.",
          content:
            "Not every launch deserves a press release, a keynote, and a blog post. Over-launching minor features is one of the most common and most damaging mistakes PMs make — it erodes trust with your audience, wears out your launch channels, and trains the market to ignore you.\n\nThe solution is launch tiers: a shared classification system that matches launch investment to feature impact.\n\nA common three-tier model:\n\nTier 1 — Major launches (1-3 per year):\n• Reserved for releases that change the company's story or open a new market\n• Full marketing investment: press, analyst briefings, customer webinars, exec announcements, paid campaigns\n• Typically 6-12 weeks of planning and several people's full attention\n• Examples: a new product, a major platform shift, a category-defining capability\n\nTier 2 — Moderate launches (6-12 per year):\n• Meaningful new features or expansions that matter to existing customers and prospects\n• Blog post, email campaign, in-product announcement, sales enablement, partner alerts\n• 2-4 weeks of planning, shared across PM, PMM, and marketing\n• Examples: a major new integration, a significant workflow upgrade, a notable enterprise capability\n\nTier 3 — Minor launches (continuous):\n• Incremental improvements, small features, quality-of-life changes\n• Changelog entry, optional in-product tooltip, social post\n• Hours to days of work, mostly self-serve\n• Examples: UI polish, small features, performance improvements\n\nHow to pick a tier — ask three questions:\n1. Will this change how prospects think about us? (Yes → at least Tier 2)\n2. Will existing customers care enough to change behavior? (Yes → at least Tier 2)\n3. Is this category-defining or story-changing? (Yes → Tier 1)\n\nWhy the tier system works: it creates a shared language across product, marketing, and sales, so nobody has to renegotiate investment for every launch. It also forces honest conversations about importance — PMs always think their feature is Tier 1, and the tier system is what pushes back.\n\nThe signal of a healthy launch function: most launches are Tier 2 or Tier 3, and Tier 1 launches are rare enough that everyone takes them seriously when they happen.",
          exercise:
            "List the last 5 things your team shipped. Assign each a tier (1, 2, or 3). How many were Tier 1 according to your classification? If the answer is more than one, your tier discipline is probably loose — what would you reclassify?",
        },
        {
          id: "gtm-and-launches:3-2",
          moduleId: 3,
          title: "The Launch Plan Document",
          summary:
            "The eight sections of a one-page launch plan, and what deliberately doesn't belong in it.",
          content:
            "A launch plan is the single artifact that keeps 10+ cross-functional partners aligned. It doesn't have to be long — the best launch plans fit on one page. What matters is that it answers the questions everyone needs answered, in a place everyone can find.\n\nA good launch plan has these sections:\n\n1. What and why: One paragraph describing what is launching, who it's for, and why it matters now. This is the elevator pitch — if a new hire reads only this, they should understand the launch.\n\n2. Goals and success metrics: The specific outcomes you're trying to drive. Use both leading indicators (awareness, pipeline, click-through) and lagging indicators (adoption, revenue, retention). Name the threshold for \"successful.\"\n\n3. Audience: Which customer segments are the primary targets. Be specific — \"developers at mid-market SaaS companies\" not \"technical users.\"\n\n4. Positioning and message: The headline, subhead, and three pillars. Link to the longer positioning doc if it exists.\n\n5. Channels and timeline: What happens on which channels on which days. A simple table with columns for date, channel, owner, content status.\n\n6. Owners: A named human for every deliverable. No \"marketing\" or \"PMM\" — an actual name. Unassigned work doesn't happen.\n\n7. Risks and dependencies: Things that could derail the launch — engineering risk, legal review, partner coordination, competitor moves. Each risk has an owner and a mitigation.\n\n8. Post-launch: What happens in the two weeks after launch day. Metric reviews, support response plans, iteration commitments.\n\nWhat not to include:\n• Implementation details — those belong in engineering docs\n• Long strategy rationale — link to it instead\n• Content drafts — keep those in separate docs and link\n\nThe rhythm: draft the launch plan as soon as the tier is decided. Review it weekly leading up to launch. Keep it living — update it as things change. The plan is valuable because people trust it to be current; a stale plan is worse than no plan.\n\nThe anti-pattern: launch plans that become formatting exercises. If you're spending more time on the template than the content, the document has become the goal. Strip it back.",
          exercise:
            "Draft a one-page launch plan for a feature your team is working on (real or hypothetical). Include all 8 sections. Which section was hardest to fill in? That gap is probably your biggest launch risk.",
        },
        {
          id: "gtm-and-launches:3-3",
          moduleId: 3,
          title: "Cross-Functional Coordination",
          summary:
            "The full cast for a mid-to-large launch, the kickoff and readiness review rituals, and how to avoid becoming the bottleneck between functions.",
          content:
            "A launch is the most cross-functional thing a PM does. A Tier 1 launch can easily involve 15+ people across 8 functions. Coordination is not a soft skill here — it's the primary mechanism that makes or breaks launches.\n\nThe full cast for a mid-to-large launch:\n• Product: PM, designer, engineering lead\n• Product marketing: PMM, content writer\n• Marketing: demand gen, comms/PR, social, email, field marketing\n• Sales: sales leadership, sales enablement, key account executives\n• Customer success: CS leadership, support team lead\n• Docs: technical writer or doc owner\n• Legal: for claims, competitive framing, new terms\n• Exec comms: for CEO/exec posts or interviews\n• Finance: if pricing or packaging changes\n\nYou probably don't need all of these for every launch — that's what launch tiers decide. But you need to consciously decide who is in and who is out, not default to \"whoever I remember to Slack.\"\n\nThe launch kickoff:\nA single 30-60 minute meeting, 4-8 weeks before launch (tier-dependent), that brings everyone into the same room. Purpose: shared understanding of what, why, when, and who. Output: the launch plan, with owners assigned live in the meeting. Skipping this meeting is the most common source of downstream misalignment.\n\nThe launch readiness review:\nA ritualized go/no-go check, typically 1 week before launch. Each function reports ready/at-risk/blocked on their deliverables. The PM is the facilitator, not the judge — the goal is to surface risk honestly, not to rubber-stamp. A good readiness review ends with a clear decision and owners for any remaining risks.\n\nCommunication rhythms during launch planning:\n• Weekly: 30-minute launch standup with core team (PM, PMM, marketing, sales lead)\n• Async: a single channel (Slack, Teams) for the launch where updates and decisions are posted\n• Pre-reads: for any decision meeting, circulate the context 24 hours ahead\n\nThe coordination failure mode: every function thinks they're aligned because they talked to the PM individually, but they haven't talked to each other. The PM becomes a bottleneck and information goes stale. Fix this by making the launch plan the source of truth and by running group syncs, not just 1:1s.\n\nA useful heuristic: if a function would be surprised to see their deliverable on the launch plan, they should have been involved earlier. Surprise is almost always a signal of broken coordination.",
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
            "How to design a beta that produces real signal, the readiness checklist that catches what matters, and why most launches are won or lost weeks before launch day.",
          content:
            "The pre-launch phase is where most launches are won or lost. By the time launch day arrives, either you're ready or you're not — no amount of launch-day heroics fixes a broken foundation.\n\nBeta programs and early access:\nA good beta does three things: it validates the product under real conditions, it generates testimonials and case studies for launch, and it identifies issues before they become public embarrassments. A bad beta is a dumping ground for half-finished features given to anyone who signs up.\n\nDesigning a beta that produces signal:\n• Start narrow. 10-30 engaged users produces better signal than 1,000 passive ones.\n• Pick users who represent your target segment, not just whoever volunteers.\n• Set explicit expectations: what they'll get, what you need from them, how long the beta lasts.\n• Instrument heavily. You want behavioral data, not just survey responses.\n• Have a real feedback loop. Weekly office hours, a private channel, direct lines to the PM.\n• Define exit criteria before you start. What has to be true to end the beta and launch?\n\nPrivate vs. public early access:\n• Private (closed beta): invite-only, tightly curated, high-touch. Best for validating and fixing. Use for Tier 1 launches.\n• Public (open beta or early access): self-serve signup, lighter touch. Best for building buzz and getting scale feedback. Use when the product is stable enough.\n• Many launches benefit from a sequence: private beta → public early access → general availability.\n\nThe readiness checklist — what must be true before launch day:\n• Product: quality bar met, rollout plan and rollback plan documented, monitoring and alerting in place\n• Docs: user-facing docs published, API reference (if applicable) updated, changelog drafted\n• Support: enablement session complete, known issues documented, escalation paths defined\n• Sales: enablement complete, battlecards updated, demo environment working\n• Legal: claims reviewed, new terms approved, competitive framing cleared\n• Marketing: content scheduled, assets approved, channels coordinated\n• Operations: capacity checked, cost implications understood, billing changes tested\n\nThe readiness review catches anything not on the list. But the list exists for a reason — every item on it has a story behind it from a launch where something went wrong.\n\nThe pre-launch anti-pattern: assuming everything will come together in the last week. It never does. Every unresolved question multiplies in stress as launch day approaches. Resolve questions aggressively in weeks 3-5 before launch, not weeks 0-1.",
          exercise:
            "For a recent (or upcoming) launch, list the three most important beta learnings — what did the beta teach you that you didn't know before? If you can't name three, the beta was probably underdesigned. What would you change next time?",
        },
        {
          id: "gtm-and-launches:4-2",
          moduleId: 4,
          title: "Launch Day: Channels and Sequencing",
          summary:
            "Owned, earned, and paid channels — and the sequencing that makes sure the right people hear the news from the right source first.",
          content:
            "Launch day is the coordinated release of content, access, and communication across multiple channels. The goal is not just to ship — it's to ship in a way that maximizes signal, reaches the right people, and holds up if things go wrong.\n\nThe three categories of channels:\n\n1. Owned channels (you fully control):\n• Product surfaces: in-product banners, what's-new modals, email to existing users\n• Content: blog post, changelog, docs updates\n• Social: company accounts (LinkedIn, X, Bluesky, etc.)\n• Direct: email lists, newsletters, community forums\n\n2. Earned channels (third parties choose to cover):\n• Press coverage and analyst briefings\n• Community posts (Hacker News, Reddit, Discord communities)\n• Customer and partner amplification\n• Organic word of mouth\n\n3. Paid channels:\n• Search and social ads\n• Sponsored newsletters and podcasts\n• Paid events and sponsorships\n\nSequencing matters as much as the channels themselves. A common sequence for a Tier 1-2 launch:\n• T-7 days: Press embargo briefings (if doing PR), analyst pre-briefings\n• T-3 days: Partner and customer notifications (so they're not surprised)\n• T-1 day: Sales team final enablement, internal all-hands announcement\n• T-0 morning: Blog post and press go live, email to existing users, in-product banner activates, social posts\n• T-0 midday: Exec amplification on personal social\n• T-0 afternoon: Community posts (Hacker News, Reddit) if appropriate\n• T+1 to T+7: Sustained social, community AMAs, podcast and newsletter placements\n\nWhy the sequence matters: customers and prospects should hear about it from the people they trust most first. Enterprise customers should hear from their account exec before they see a blog post. Partners should hear before the press. Employees should hear before customers. Get this order wrong and you lose goodwill with the people who matter most.\n\nThe launch-day war room:\nFor Tier 1-2 launches, it's worth setting up a dedicated channel (or physical room) for launch day itself. Core team on call, monitoring dashboards open, press tracking running, customer support ready for volume. The war room runs from the moment things go live until the first wave of reactions is handled (usually 4-8 hours for software launches).\n\nWhat to track in real time on launch day:\n• Traffic to landing pages and blog post\n• Product metrics: signups, activations, feature adoption\n• Support ticket volume (and for what)\n• Social sentiment and press coverage\n• Any engineering alerts or degradation\n\nThe graceful failure principle: things will go wrong on launch day. An engineering issue, a typo in the blog post, a critical bug report from a beta user. Plan for failure — who makes the call to delay, who communicates, who fixes. The launches that look smooth from the outside usually had several silent fires that were handled well internally.",
          exercise:
            "Sketch the launch-day sequence for your next launch (or the last one). List the first 5 things that happen, in order, with approximate times. Where would a mistake in ordering do the most damage? That's where you should have a written plan, not just an assumption.",
        },
        {
          id: "gtm-and-launches:4-3",
          moduleId: 4,
          title: "Post-Launch: Measurement and Iteration",
          summary:
            "Leading vs. lagging launch metrics, the post-launch cadence from day 1 through week 8, and why most launches die from being abandoned, not from being bad.",
          content:
            "Most teams treat launch day as the finish line. The best teams treat it as the starting line. What happens in the two weeks after launch is where real learning happens and where the launch's actual outcomes are determined.\n\nLeading vs. lagging launch metrics:\nLeading metrics tell you early if the launch is working. Lagging metrics tell you later if it actually succeeded.\n\nLeading (day 1 - week 1):\n• Landing page traffic and conversion rate\n• Signups or trial starts\n• In-product awareness (banner clicks, what's-new opens)\n• Social sentiment and press coverage volume\n• Support ticket volume and theme\n• Initial activation: did new users reach first value?\n\nLagging (week 2 - month 3):\n• Adoption depth: are users returning, using the feature repeatedly?\n• Retention impact: did the launch move retention curves?\n• Revenue impact: expansion, new ARR, conversion rate changes\n• NPS or satisfaction shifts\n• Competitive response and market positioning changes\n\nThe biggest post-launch mistake is measuring only leading metrics and declaring victory. A launch with huge day-1 signups but no week-4 retention is not a successful launch — it's a successful marketing campaign for a product nobody wanted.\n\nThe post-launch cadence:\n• Day 1: War-room triage. Fires fought, obvious issues fixed.\n• Day 2-3: First data review. Is anything surprising? Any channels over- or under-performing?\n• Week 1: Full launch review with the launch team. What's working, what's not, what should change?\n• Week 2: Iteration decisions. Changes to messaging, channel mix, or product based on the data.\n• Week 4: First meaningful adoption read. Is the feature sticking?\n• Week 6-8: Post-launch retro. What did we learn about our launch process?\n\nThe retro should cover three things:\n1. Did we hit the goals we set? (Measure against the launch plan's success metrics.)\n2. What surprised us? (Both good and bad — surprises are where the learning lives.)\n3. What would we do differently next time? (Process, timing, channel mix, involvement.)\n\nWhen a launch is 'done':\nA launch is done when either (a) the metrics have stabilized and further investment isn't changing them, or (b) you've decided to treat subsequent work as a new effort rather than launch continuation. Most launches peter out around week 3-4, not because they're done but because the team moves on. The teams that keep investing in launches through week 8-12 often see 2-3x the eventual adoption.\n\nThe harsh truth: a launch is only as successful as the sustained behavior change it creates. Day-one metrics are vanity until you see the weeks-later metrics hold up.",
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
            "Why most launches die in week 3, who adopts in the second wave, and the tactics that keep a launch alive past the initial burst.",
          content:
            "Most launches die in week 3. Not because the product is bad, and not because the launch was poorly executed — but because the team stops paying attention. The early adopters have adopted, the initial press has moved on, the team is onto the next thing. The feature enters a slow fade.\n\nThe second wave of adoption is the difference between a feature that matters and a feature that faded. Getting the second wave requires deliberate, sustained effort — and it's almost always the highest-leverage post-launch work a PM can do.\n\nWho adopts in the second wave:\n• Existing users who didn't need the feature on day one, but whose workflow has evolved\n• Prospects who saw the launch but weren't ready to act\n• New users coming in through normal acquisition who now encounter the feature\n• Customers reached by sales and CS teams in renewal and expansion conversations\n\nTactics for driving the second wave:\n\n1. Lifecycle messaging: Set up triggered messages (email, in-product) that reach users at the moment they'd benefit from the feature — not on launch day, but when they hit a relevant state in the product.\n\n2. In-product nudges: Contextual tooltips, empty-state prompts, and upgrade affordances that surface the feature when it's relevant. Not launch banners — those fade. Ongoing contextual prompts.\n\n3. Case studies and social proof: Launch-day case studies are often speculative (\"we expect this to...\"). Week-4 case studies are real (\"here's what we actually got\"). Publish them.\n\n4. Sales and CS enablement refreshes: The first enablement session happens before launch. A second enablement session 4 weeks later, based on real data and customer feedback, is even more valuable. Skip this at your peril.\n\n5. Content depth: Launch content is broad and announcement-y. Follow-up content should be deep and tactical — how to use the feature, patterns from real customers, advanced use cases.\n\n6. Community engagement: Community members who adopt early are your best amplifiers. Engage them directly, highlight their work, and turn them into reference customers.\n\nThe PM's role in sustaining momentum:\n• Watch the metrics weekly for 8 weeks after launch, not just week 1\n• Diagnose adoption gaps — is it awareness, comprehension, or value?\n• Feed insights back into product, content, and sales\n• Advocate internally for continued investment when the organization wants to move on\n\nThe organizational challenge: sustaining momentum is unsexy work. There's no launch-day rush, no blog post to celebrate, no executive to impress. The PMs who do this work well are often the ones whose features end up mattering — even if the recognition comes later.",
          exercise:
            "For the last feature your team launched, what happened in weeks 3-8 after launch? If the answer is 'we moved on,' what one tactic from this lesson could have been applied to drive a second wave? Why wasn't it?",
        },
        {
          id: "gtm-and-launches:5-2",
          moduleId: 5,
          title: "Launches for Different Audiences",
          summary:
            "How enterprise, SMB, consumer, and developer-tool launches each demand a different playbook — and what happens when you mismatch the style to the audience.",
          content:
            "The same feature launches completely differently depending on who it's for. A pattern that works beautifully for developers can fall flat for CFOs. A launch that resonates with consumers can feel tone-deaf to enterprise buyers. Understanding the audience-specific playbook is what separates PMs who launch well across contexts from those who only know one style.\n\nEnterprise launches:\n• Audience: Procurement committees, IT decision-makers, line-of-business leaders with budgets\n• What they care about: Risk, ROI, references, compliance, long-term support, integration, security\n• Dominant channels: Account executives, analyst relations (Gartner, Forrester), field events, executive briefings, white papers, reference customers\n• Timeline: Launches build slowly and sustain over quarters. \"Launch week\" is an artifact — real adoption happens over months.\n• Key tactics: Design partner programs, named reference customers, analyst briefings 2-3 weeks before launch, sales enablement as the most important deliverable\n• Common mistakes: Treating it like a PLG launch (in-product banners only, no sales enablement), skipping analyst engagement, lacking reference customers at launch\n\nSMB and mid-market launches:\n• Audience: Business owners, department heads, individual decision-makers with some budget authority\n• What they care about: Speed to value, price, ease of adoption, low overhead\n• Dominant channels: Content marketing, SEO, email, webinars, lower-touch sales\n• Timeline: Mixed — some bursts at launch, significant long-tail from content and search\n• Key tactics: Strong landing pages, comparison content, free trials with clear activation paths, webinars\n• Common mistakes: Over-investing in enterprise-style artifacts (analyst briefings) that don't reach this audience\n\nConsumer (B2C) launches:\n• Audience: Individual users making personal purchase or adoption decisions\n• What they care about: Immediate utility, social proof, aesthetics, emotional resonance\n• Dominant channels: Social media, influencers, press (TechCrunch, The Verge, lifestyle press), community (Reddit, Discord), paid performance\n• Timeline: Usually a big burst at launch followed by a fast fade. Consumer launches live or die in the first 72 hours.\n• Key tactics: Viral mechanics, waitlists, beta access as status, launch-day press embargo, community seeding\n• Common mistakes: Underinvesting in launch-day moment, treating it like enterprise with long timelines\n\nDeveloper-tool launches (a special case):\n• Audience: Individual developers, often with bottoms-up adoption into teams\n• What they care about: Technical depth, documentation quality, open-source bona fides, community\n• Dominant channels: Hacker News, Reddit (r/programming, language-specific subreddits), developer newsletters, GitHub, technical blog posts\n• Key tactics: Deep technical content, working demos, open-source components, community engagement, founder-led posting\n• Common mistakes: Marketing-speak (instant credibility killer), glossy press releases, lack of technical depth\n\nThe transferable principle: don't launch in a style mismatched to the audience. A launch that feels like \"enterprise software trying to be cool\" or \"consumer product pretending to be enterprise-grade\" fails on both fronts. Study the launches that work in your audience segment and borrow their patterns.",
          exercise:
            "Identify your product's primary audience (enterprise, SMB, consumer, developer). Now list one launch tactic from a different audience category that your team has mistakenly used. What did it cost you?",
        },
        {
          id: "gtm-and-launches:5-3",
          moduleId: 5,
          title: "When Launches Fail (and How to Recover)",
          summary:
            "How to diagnose whether a flop is a product, positioning, or distribution problem — and the very different recovery moves each one requires.",
          content:
            "Sometimes launches flop. The metrics are flat, the press is quiet, the customers don't care. Every experienced PM has been through at least one. The question isn't whether it will happen — it's whether you can diagnose why and recover.\n\nStep 1: Diagnose what kind of failure this is\nLaunch failures fall into three categories, and the recovery for each is completely different:\n\nProduct problem:\n• Users tried it and found it broken, confusing, or not useful\n• Symptoms: high signup/activation, low retention; negative support sentiment; direct feedback about the product itself\n• This is the hardest failure because the fix is in the product, not the launch\n\nPositioning problem:\n• Users don't understand what it is or why they should care\n• Symptoms: low engagement with launch content, confused questions, press coverage that describes the feature incorrectly, sales team can't pitch it\n• The fix is messaging work, and it can happen fast\n\nDistribution problem:\n• The right audience never saw the launch\n• Symptoms: the few who did see it loved it, but traffic and reach were low; the channels used didn't match the audience\n• The fix is channel strategy, and it's the easiest to address\n\nHow to diagnose:\n• Look at the funnel. Where do users drop off? Awareness (distribution problem)? Comprehension (positioning problem)? Activation or retention (product problem)?\n• Read the support tickets and social sentiment for qualitative signal\n• Talk to 5-10 target users who didn't adopt. Ask them open-ended questions about what they saw, what they understood, and why they didn't act\n\nStep 2: Decide what to do\n\nRelaunch (if positioning or distribution problem):\n• Write new messaging based on what you learned\n• Pick different channels that better reach the target audience\n• Relaunch quietly — don't announce a relaunch, just do another launch with different framing\n• Use different anchor content: a deeper technical post, a customer story, a comparison piece\n• Timing: 4-8 weeks after the original launch, often tied to a small feature improvement as a reason\n\nIterate the product (if product problem):\n• Fix the core issue based on feedback\n• Don't relaunch until the product is meaningfully better\n• When you relaunch, acknowledge the iteration — customers respect teams that listen and improve\n• Timing: however long the product fix takes, plus a few weeks of validation\n\nSunset or reposition (if fundamental mismatch):\n• Sometimes the launch fails because the feature is solving a problem nobody has, or the audience doesn't exist\n• The mature move is to stop investing, either by sunsetting the feature or repositioning it as something smaller (e.g., a supporting capability rather than a standalone product)\n• This is hard emotionally and politically, but forcing continued investment into something that isn't working is worse\n\nThe recovery mindset:\nFailed launches are data, not disasters. The teams that recover well treat them as research investments — expensive, but not wasted. The teams that never recover are the ones that can't admit the launch failed, or that relaunch with the same positioning and channels hoping for different results.\n\nA sign of a healthy product culture: the team can honestly say \"the launch didn't work, here's what we learned, here's what we're doing next\" without defensiveness or blame. That culture produces better launches over time because it produces honest post-launch retrospectives.",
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
