import type { Course } from "../types.js";

export const COMMUNICATION_AND_STAKEHOLDERS: Course = {
  id: "communication-and-stakeholders",
  title: "Communication and Stakeholder Management",
  description:
    "The highest-leverage PM skill — from everyday writing and stakeholder mapping through executive alignment and influence without authority.",
  color: "#B07278",
  category: "Communication",
  order: 10,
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
          summary:
            "Why PMs spend 60–80% of their time communicating, and why communication is the highest-ROI skill a PM can deliberately practice.",
          content:
            "Product managers have almost no formal authority. They don't manage engineers, they don't control budgets, they rarely hire. What they have is influence — and influence is almost entirely a function of communication.\n\nStudies and internal surveys at major tech companies consistently show that PMs spend 60-80% of their working time communicating: writing docs, running meetings, sending Slack messages, giving updates, negotiating priorities, explaining decisions. A PM who is technically brilliant but a weak communicator is usually a weak PM. A PM who is a strong communicator, even with average technical chops, usually outperforms.\n\nWhat \"good PM communication\" actually means:\n• Clear: the reader gets the point without re-reading\n• Concise: no words wasted, no filler paragraphs, no padding\n• Audience-aware: framed for the specific reader, not for the writer\n• Action-oriented: every communication drives a decision, a change in understanding, or an action\n• Honest: includes the hard parts, the risks, and the things you don't know\n\nThe compound effect of communication: one well-written doc can replace ten meetings. One clear narrative can align a 50-person org. One well-pitched proposal can unlock six months of engineering investment. Conversely, one confused spec can produce three weeks of wasted work, and one bad exec update can cost a PM an entire relationship. Communication is the highest-leverage lever a PM has, in both directions.\n\nThe cost of weak communication is rarely visible in a single moment — it shows up as slow decisions, repeated questions, misaligned teams, political drag, and loss of trust. These costs compound silently. By the time a team notices that \"nothing ships around here,\" the root cause is often that the PM's communication has been quietly failing for months.\n\nThe encouraging news: communication is a trainable skill. It's also the PM skill with the highest return on investment for deliberate practice. Every week you improve how you write, how you frame arguments, how you run meetings, you get compounding returns.",
          exercise:
            "Estimate what percentage of your last working week was spent on communication (writing, meetings, messages, docs). Now identify the single highest-leverage piece of communication you produced that week. If you couldn't name one, what does that tell you about where your time went?",
        },
        {
          id: "communication-and-stakeholders:1-2",
          moduleId: 1,
          title: "Audience-First Communication",
          summary:
            "The four questions to ask before writing anything, and why 'after reading this, [audience] should [action]' is the only sentence that matters.",
          content:
            "Most bad communication happens because the writer started with what they wanted to say instead of who they were saying it to. Audience-first communication flips this: every act of writing or speaking starts by asking who will consume it and what they need.\n\nFour questions to ask about your audience before you write a single word:\n\n1. What do they already know? Don't waste their time re-explaining context they live in. Don't assume they know things they don't. The gap between these determines how much setup is needed.\n\n2. What do they need to know? Not everything you know — just the subset that lets them do their job or make a decision. Cut everything else.\n\n3. What do they care about? An engineer cares about technical constraints and implementation risk. A designer cares about user experience and edge cases. An executive cares about business impact and strategic fit. The same information needs to be framed differently for each.\n\n4. What will they do next? Every piece of communication should drive a specific next action — a decision, a change in behavior, a re-prioritization. If you can't name the action you want, you don't yet know why you're writing.\n\nThe \"so what\" test: after drafting anything, read it from the audience's perspective and ask \"so what?\" at every paragraph. If a paragraph doesn't survive the test, cut it.\n\nThe danger of writing for yourself: many PM docs are really the PM thinking out loud in public. They rehearse the writer's internal reasoning rather than serving the reader. Signs you're writing for yourself: the doc follows the chronology of your investigation, the doc includes everything you learned (not just what the reader needs), the doc lacks a clear recommendation because you're still working it out. Drafting in private is fine. Shipping a self-facing draft to an audience is not.\n\nA useful discipline: before writing, write down the single sentence \"After reading this, [audience] should [action].\" That sentence is your north star for the whole piece. Everything in the doc either serves that sentence or gets cut.",
          exercise:
            "Take a doc or email you sent recently. Write the sentence: \"After reading this, [my audience] should [specific action].\" How well did the actual doc serve that sentence? What would you cut or reframe if you rewrote it?",
        },
        {
          id: "communication-and-stakeholders:1-3",
          moduleId: 1,
          title: "Choosing the Right Medium",
          summary:
            "Sync vs. async, written vs. verbal — and a working framework for matching the medium to the message instead of defaulting to meetings.",
          content:
            "The medium is half the message. A decision buried in a Slack thread is a decision nobody made. A one-line question turned into a 30-minute meeting is a waste of five people's time. Matching the medium to the message is a core PM skill.\n\nThe two dimensions that matter most:\n\nSynchronous vs. asynchronous:\n• Synchronous (meetings, calls): high-bandwidth, real-time, good for ambiguous or emotional topics. Expensive: costs the sum of everyone's attention.\n• Asynchronous (docs, memos, email, async Slack): lower-bandwidth but scalable, creates a record, lets readers engage on their schedule. Cheaper per person but slower to resolve.\n\nWritten vs. verbal:\n• Written: forces clarity, creates artifacts, survives the meeting, scales to readers not in the room\n• Verbal: faster to adapt, better for nuance, builds relationships, but evaporates the moment the conversation ends\n\nA rough decision framework:\n• Complex decision, multiple stakeholders → written narrative, then a synchronous review meeting\n• Simple decision, clear owner → async message or ticket\n• Sensitive topic (feedback, conflict, morale) → synchronous, usually 1:1\n• Quick question with a factual answer → async chat\n• Teaching, onboarding, or culture → synchronous with follow-up written artifact\n• Status update to many people → async written\n• Decision that will affect 10+ people → written doc first, meeting to discuss, written decision after\n\nMeeting cost: a 1-hour meeting with 8 people costs 8 person-hours. If those people are senior, that's easily $2,000-$4,000 in loaded cost. If the same outcome could be reached with a written doc and async comments, the meeting was waste. Before scheduling any meeting, ask: \"Could this be a doc?\" Before writing any doc, ask: \"Does this actually need to be read by anyone, or am I just creating busywork?\"\n\nThe two most common medium mistakes:\n1. Calling a meeting to make a decision that isn't ready — nobody has the context, the meeting becomes a whiteboarding session, no decision emerges, another meeting gets scheduled. The fix: send a pre-read 48 hours ahead, or cancel the meeting until the decision is pre-wired.\n2. Trying to resolve an ambiguous conflict in a Slack thread — tone gets lost, sides harden, the thread becomes a record of the fight instead of a resolution. The fix: move to synchronous as soon as a conversation gets emotionally charged.\n\nMediums have opinions. Choose deliberately.",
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
          summary:
            "The eight essential sections of a modern PRD, what a PRD isn't for, and why short PRDs force clarity while long ones hide confusion.",
          content:
            "The Product Requirements Document (PRD) is the PM's most common and most often misunderstood artifact. A good PRD aligns a team on what to build and why. A bad PRD is a bureaucratic exercise that nobody reads and that slows everyone down.\n\nWhat a PRD is for:\n• Align engineers, designers, and stakeholders on a shared understanding of the problem and the solution\n• Capture the non-obvious decisions and trade-offs so they can be revisited later\n• Serve as a reference during and after build, not a contract\n\nWhat a PRD is not for:\n• Specifying every UI detail (that's design's job)\n• Specifying every technical detail (that's engineering's job)\n• Replacing conversations (a PRD complements discussion, it doesn't substitute for it)\n• Protecting the PM from blame when things go wrong\n\nThe essential sections of a modern PRD:\n\n1. Problem and context: What user or business problem are we solving? Why now? Include the data or research that makes this a real problem.\n\n2. Users and use cases: Who is this for? What are the 3-5 core scenarios the solution must support? Specific personas beat abstract ones.\n\n3. Goals and success metrics: What does success look like? Include both user-facing outcomes (activation rate, task completion) and business outcomes (revenue, retention). Name the metric and the target.\n\n4. Non-goals: What are we explicitly not doing, and why? This is often the most useful section because it prevents scope creep.\n\n5. Scope and requirements: What the product needs to do. User stories or feature lists. Leave implementation open.\n\n6. User flow: A visual or step-by-step walkthrough of the core experience. Usually a link to design work rather than in the PRD itself.\n\n7. Edge cases and open questions: Edge cases you've identified, plus questions you haven't resolved yet (with owners and deadlines).\n\n8. Launch criteria: What has to be true to ship? This often doubles as a go/no-go list.\n\nLiving vs. frozen PRDs: most modern teams treat PRDs as living documents that evolve through the build. This is healthier than frozen PRDs as long as changes are tracked and communicated. A PRD with a change log is far more useful than one that's been silently rewritten.\n\nThe most common PRD failure: length. A PRD that takes 30 minutes to read will not be read by most of the team. A PRD that fits in 5 minutes — a one-pager with links to deeper docs — actually gets read. Short PRDs force clarity. Long PRDs hide confusion.",
          exercise:
            "Take a PRD (or similar spec) you wrote recently. Count how many of the 8 essential sections it has. Which section was weakest or missing? What would adding it have changed about how the team received the doc?",
        },
        {
          id: "communication-and-stakeholders:2-2",
          moduleId: 2,
          title: "Strategy Docs and One-Pagers",
          summary:
            "The seven-section one-pager that forces ruthless clarity, and how writing for execs differs from writing for teams.",
          content:
            "Strategy docs and one-pagers sit one level above PRDs. Where a PRD says \"here is what we're building,\" a strategy doc says \"here is the direction we're going and why.\" The audience is usually broader — peers, leadership, sometimes the whole company — and the stakes are higher.\n\nThe one-pager: the most underused format in product management. A one-pager forces ruthless clarity. You have roughly 500-800 words to make a case, and that constraint is a feature, not a bug.\n\nThe structure of a strong one-pager:\n\n1. Title and TL;DR (2-3 sentences): The whole argument in a headline form. If the reader only reads this, they should understand the recommendation and its rationale.\n\n2. Context (1 paragraph): Why this, why now. What situation in the business or market prompted this doc?\n\n3. Problem (1 paragraph): The specific problem being addressed. Be concrete. Include evidence.\n\n4. Recommendation (1 paragraph): What you propose to do. Specific enough that a reader could act on it.\n\n5. Rationale (1-2 paragraphs): Why this recommendation over the alternatives. Surface the trade-offs explicitly.\n\n6. What we'd need (1 paragraph): Resources, timeline, dependencies. Make the ask concrete.\n\n7. Risks and open questions (a few bullets): The things that could go wrong, and the things you haven't resolved.\n\nThat's it. One page, ideally in under 800 words. If you can't fit your argument in that space, either your argument isn't crisp yet or you're trying to cover too much.\n\nLonger strategy docs (3-10 pages): appropriate when the topic is genuinely complex and the audience needs more context. Structure them with an executive summary at the top (which can itself be a one-pager), followed by deeper sections that readers can skim or dive into based on their interest.\n\nWriting for execs vs. teams:\n• For execs: lead with the recommendation. They're optimizing for decision velocity, not for your reasoning process. Put the bottom line first, then make the case.\n• For teams: context and reasoning can come earlier. Teams are going to execute on this, so they need to understand the \"why\" at a deeper level before they see the \"what.\"\n\nThe common mistake: writing a strategy doc as a narrative of the PM's thinking process. The reader doesn't need to relive your journey — they need the destination and enough rationale to trust it. Cut the tour and give them the map.",
          exercise:
            "Pick a decision your team is currently working through. Draft a one-pager for it using the 7-section structure. Pay attention to where you're tempted to add more detail — that's usually a sign that your thinking isn't yet crisp enough to compress.",
        },
        {
          id: "communication-and-stakeholders:2-3",
          moduleId: 2,
          title: "Narratives and Decision Memos",
          summary:
            "Why Amazon-style 6-page narratives consistently beat slide decks for complex decisions — and how silent reading transforms the meetings that follow.",
          content:
            "The narrative memo is the highest-leverage written format in product management, and it's underused at most companies. Amazon famously replaced PowerPoint with 6-page narratives for decision meetings. Many other companies have adopted similar practices because narratives consistently produce better decisions than decks.\n\nWhy narratives beat slides for complex decisions:\n• Slides reward the presenter's charisma and penalize complex ideas\n• Slides let writers hide weak arguments behind bullet points\n• Slides optimize for the 30 seconds of reading, not for real engagement\n• Narratives force the writer to construct full sentences, which forces clearer thinking\n• Narratives can be re-read and referenced long after the meeting\n\nThe Amazon-style 6-pager (the rough template — many variations exist):\n\n1. Introduction / context (½-1 page): What is this about, why are we discussing it, what decision are we seeking?\n\n2. Problem statement (1 page): A deep, concrete description of the problem. Data, evidence, user quotes, examples.\n\n3. Options considered (1-2 pages): The realistic alternatives. For each, describe it in its strongest form, list the pros and cons honestly, and explain why it is or isn't the right choice.\n\n4. Recommendation (1 page): The specific proposal. Enough detail that the reader can picture it concretely.\n\n5. Risks and open questions (½-1 page): What could go wrong, what we don't yet know, what assumptions we're making.\n\n6. Appendix / FAQ (0-2 pages): Pre-answers to the questions you expect the audience to ask. A good FAQ is a sign of a well-prepared author.\n\nThe silent reading ritual: in a narrative-driven meeting, the first 20-30 minutes are spent silently reading the memo. Everyone is literally on the same page before discussion begins. This feels awkward the first time but is dramatically more effective than presentations because it forces everyone to engage with the same specific content. Discussion then goes directly to the hard parts rather than re-explaining the basics.\n\nWhen to use a narrative vs. other formats:\n• Narrative: complex decisions, significant investments, multi-team alignment, strategic pivots\n• One-pager: smaller decisions, quick alignment, proposal framing\n• PRD: alignment on what to build within an already-decided direction\n• Slide deck: external presentations, broad executive storytelling, training\n\nThe biggest narrative anti-pattern: writing a narrative that's really a slide deck in prose form — thin on actual reasoning, heavy on assertions, no honest treatment of the alternatives. A real narrative engages with the alternatives the reader will think of, and defeats them (or acknowledges where they win).",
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
          summary:
            "How to build a complete stakeholder map across decision-makers, influencers, contributors, and observers — and why hidden stakeholders cause most preventable launch delays.",
          content:
            "A stakeholder is anyone who has influence over your product's direction or outcomes — positively or negatively. The first mistake most PMs make is defining this set too narrowly. The second is thinking the set is static.\n\nStart with a broad definition. Your stakeholders usually include:\n\nDirect collaborators:\n• Engineering leads and engineers\n• Design\n• QA and test\n• Data and analytics\n\nInternal partners:\n• Sales and sales engineering\n• Customer success and support\n• Marketing and product marketing\n• Operations\n\nFunctional partners:\n• Legal and compliance\n• Finance\n• Security\n• Privacy\n• Localization\n\nLeadership:\n• Your direct manager\n• Your manager's manager\n• Cross-functional leaders whose teams depend on your work\n• Executive sponsors for the area\n\nExternal:\n• Key customers (especially reference accounts and design partners)\n• Strategic partners\n• Regulators (in some industries)\n\nFour categories for sorting the list:\n\n1. Decision-makers: People whose explicit approval is required. Often fewer than you think — usually 2-5 people for a given scope.\n\n2. Influencers: People who shape what decision-makers decide. These are often the most important relationships a PM has because they're leverage without formal veto power.\n\n3. Contributors: People whose work you need but who don't decide direction. Treat with respect and clear communication; don't treat them as a rubber stamp.\n\n4. Observers: People who want to be kept informed but don't need to be consulted. Often the largest group. Efficient communication to them is a core skill.\n\nThe hidden stakeholders: every PM has stakeholders they don't initially recognize. Legal teams get involved late and then block launches. Finance finds out about pricing changes after the fact. A partner team has a dependency nobody flagged. Regional ops teams have contractual obligations you didn't know about. Hidden stakeholders surface at the worst possible moment — usually right before launch — and they are the single biggest source of preventable launch delays.\n\nMapping exercise: for any significant initiative, write the list of stakeholders by category. Then ask the five most informed people on your team \"who am I missing?\" You will always be missing someone. Update the map weekly as you learn more. A stakeholder map that isn't changing is a stakeholder map that's gone stale.",
          exercise:
            "For your current major project, write out your stakeholder map across the four categories. Then ask a teammate \"who am I missing?\" Note who gets added. What does it tell you about the parts of the organization you don't yet have good visibility into?",
        },
        {
          id: "communication-and-stakeholders:3-2",
          moduleId: 3,
          title: "The Influence × Interest Matrix in Practice",
          summary:
            "How to actually engage each quadrant week to week — including the common anti-patterns of over-engaging the easy people and under-engaging the senior ones.",
          content:
            "The Influence × Interest matrix is a simple but powerful tool for deciding how to engage different stakeholders. PM Foundations introduced it briefly — this lesson goes deeper on how to actually apply it week to week.\n\nThe matrix has two axes:\n• Influence: How much ability this person has to affect your outcomes (positively or negatively)\n• Interest: How much this person cares about what you're doing\n\nThe four quadrants and the engagement tactic for each:\n\nHigh influence, high interest — Manage closely:\nThese are the people whose alignment is mission-critical. They care, they can affect outcomes, and they'll be engaged whether you want them to be or not. You want this engagement to be on your terms.\n• Weekly or bi-weekly 1:1s\n• Pre-wire all major decisions with them before group meetings\n• Share drafts early, invite input, genuinely incorporate feedback\n• Never let them be surprised by anything in a public setting\n\nHigh influence, low interest — Keep satisfied:\nSenior leaders who could veto or redirect your work but who aren't paying close attention. The risk here is that they stay disengaged until something alarms them, at which point they overreact.\n• Concise monthly or quarterly updates\n• Escalate risks early rather than burying them\n• Make it easy for them to stay informed without reading 50-page docs\n• Do not over-communicate — they will tune out and resent the noise\n\nLow influence, high interest — Keep informed:\nPower users, subject-matter experts, engaged team members who care about what you're doing but can't directly decide direction. These are often your best source of feedback and your best amplifiers.\n• Share public roadmap updates, release notes, changelogs\n• Invite to demos and open office hours\n• Incorporate their feedback but don't let them drive strategy\n• Gratitude and acknowledgment go a long way\n\nLow influence, low interest — Monitor:\nPeripheral stakeholders who don't need much engagement. Don't waste your time here beyond basic inclusion in broadcast communications.\n\nCommon anti-patterns to watch for:\n\n• Over-engaging the \"monitor\" quadrant because they're easier to talk to than the \"manage closely\" quadrant. PMs often spend more time with the people they like than the people who matter most — this is a tell for political risk.\n\n• Under-engaging \"keep satisfied\" because they're intimidating. Senior leaders who feel uninformed become aggressive. Brief updates on your schedule are much better than fire drills on theirs.\n\n• Treating the matrix as static. People's interest and influence shift as the project evolves. The matrix needs to be revisited every few weeks.\n\n• Using the matrix only to categorize, not to plan. The output of the matrix should be a concrete engagement plan: who gets what, when, in what format.",
          exercise:
            "Draw the Influence × Interest matrix for your current project with 6-10 named people placed on it. For the \"manage closely\" quadrant, write one specific engagement action you will take in the next week for each person. For the \"keep satisfied\" quadrant, write what your update rhythm should be.",
        },
        {
          id: "communication-and-stakeholders:3-3",
          moduleId: 3,
          title: "Understanding What Each Stakeholder Actually Wants",
          summary:
            "Why stated requests rarely match real needs, and how to read a stakeholder by understanding the job they're being measured on.",
          content:
            "A stakeholder's stated requests are rarely what they actually want. A VP who demands \"faster shipping\" might actually want to stop being blindsided in board meetings. An engineering lead who pushes back on scope might actually be worried about burnout on her team. A sales director who keeps asking for a specific feature might actually be trying to rescue a specific deal.\n\nThe distinction between stated wants and actual needs is one of the highest-value insights a PM can develop about their stakeholders. PMs who navigate by stated wants get whiplashed by contradictory requests. PMs who understand actual needs can often satisfy a stakeholder without building the specific thing they asked for.\n\nThe \"what is their job\" frame:\nEvery stakeholder has a job that they are being measured on, and their requests usually come from that job's pressures. Understanding their job — what they are being measured on, what they're worried about, what makes them look good or bad to their own manager — is the fastest way to understand the real motivation behind their asks.\n\n• A head of sales is measured on pipeline and close rate. Their feature requests usually come from deals they're trying to win or losses they're trying to prevent.\n• A head of customer success is measured on retention and renewal. Their requests usually come from churn risks or upsell opportunities.\n• A head of engineering is measured on velocity, quality, and team health. Their pushback usually comes from one of those three pressures.\n• A finance lead is measured on forecasting accuracy and cost control. Their interest in your roadmap is usually about predictability.\n• An executive is measured on company-level outcomes and is usually scanning for things that could derail them or accelerate them.\n\nHow to read a stakeholder:\n\n1. Ask open-ended questions. \"What are you trying to accomplish this quarter?\" \"What would make the next board meeting go well?\" \"What's the thing on your plate that worries you most?\" These questions surface the real motivations.\n\n2. Listen for the problem under the solution. When someone asks for a specific feature, ask \"what would that unlock for you?\" The answer is almost always more useful than the feature itself.\n\n3. Watch for patterns. If the same stakeholder keeps bringing up the same theme across different conversations, that theme is their actual priority, regardless of which specific requests it's dressed up as.\n\n4. Gather peer intel. Your peers who work with the same stakeholders often know what's really going on. Quick async conversations with them can save months of misreading a key stakeholder.\n\n5. Acknowledge the real need, then negotiate the response. \"I hear that what you really need is predictability on the Q3 launch date. Here's how I can give you that without committing to the specific feature.\"\n\nThe long-term payoff: stakeholders trust PMs who understand what they're actually dealing with. Once that trust is established, the relationship shifts from transactional (requests and responses) to collaborative (shared problem-solving). That shift is the single biggest multiplier on a PM's effectiveness in an organization.",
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
          summary:
            "The three things every manager needs — no surprises, clear updates, aligned priorities — plus how to disagree productively and when to escalate.",
          content:
            "\"Managing up\" is one of the most misunderstood phrases in professional work. It does not mean flattering your boss, playing politics, or manipulating decisions. It means actively making your manager's job easier and creating the conditions where both of you can succeed.\n\nThe three things every manager needs from their PMs:\n\n1. No surprises. Managers are often evaluated by their own managers on how well they know what's happening in their org. A PM who lets their manager get blindsided — by a slipped launch, a customer complaint, a team conflict — is damaging the relationship even if the underlying issue isn't their fault. The rule: if something would embarrass or surprise your manager, they should hear about it from you first, in private, before they hear about it from anyone else.\n\n2. Clear, reliable updates. Your manager has 5-15 other things to track besides your work. Make it cheap for them to stay informed. A weekly or bi-weekly written update that covers what you shipped, what's coming, what's at risk, and what you need help with is worth its weight in gold. The update should be scannable in 2 minutes, with deeper detail available on request.\n\n3. Alignment on priorities. Your manager's priorities should be your priorities — at least for the portion of your work that rolls up to them. If you're not sure what your manager thinks is most important, you're already misaligned. Explicitly ask. \"What are the two or three things you most need from my team this quarter?\" is a question you should ask every quarter.\n\nDisagreeing with your manager productively:\nYou will disagree with your manager. That's healthy. How you disagree matters:\n• Disagree in private, not in public. Never undercut your manager in a group meeting.\n• Come with the full picture: your recommendation, the reasoning, and an honest treatment of their position\n• Distinguish between \"I disagree\" and \"this is a dealbreaker.\" Most disagreements are the first, not the second\n• If you lose the argument, commit to the decision. Half-committing is worse than losing cleanly\n• Escalate rarely. Most disagreements should resolve at your level\n\nWhen to escalate beyond your manager:\nOccasionally a disagreement is important enough that you need a second opinion from someone above your manager. This is a high-risk move. Do it only when:\n• You've genuinely tried to resolve it 1:1 and hit an impasse\n• The stakes are high enough to justify the political cost\n• You've told your manager explicitly that you're planning to escalate — never behind their back\n\nEscalation is a tool that loses its effect if overused and damages trust if misused. Reserve it for real deadlocks on important issues.\n\nThe reciprocity principle: the best managers also manage down well. If your manager consistently fails to give you clarity, support, or honest feedback, that's a real problem. Managing up requires a manager who is trying to manage down. If that's not happening, the conversation you need is about the relationship itself, not about any specific project.",
          exercise:
            "Write a one-paragraph status update you could send your manager this week, structured as: (1) what you shipped, (2) what's coming next, (3) what's at risk, (4) what you need. If you couldn't fill in one of those sections, that's the part of your work you and your manager are least aligned on.",
        },
        {
          id: "communication-and-stakeholders:4-2",
          moduleId: 4,
          title: "Managing Across (Peers and Partner Teams)",
          summary:
            "Why cross-team work runs on a favor ledger, the discipline of pre-wiring decisions, and how to handle dependencies without burning relationships.",
          content:
            "Managing across is usually the hardest form of workplace influence. You have no authority over your peers, your goals may partially conflict with theirs, and the success of your work often depends on their cooperation. PMs who are strong at managing up and down but weak at managing across tend to hit a career ceiling — because impact at scale requires cross-team collaboration.\n\nThe reciprocity principle:\nCross-team relationships run on an informal ledger of favors. When another PM helps you, you owe them. When you help them, they owe you. Over time, the balance of favors you've given determines how much cooperation you can expect to receive. PMs who try to extract cooperation without contributing back burn through goodwill quickly and are often surprised when peers stop responding to their requests.\n\nConcretely: find ways to make other PMs' lives easier. Share lessons learned, flag risks to their work that you notice, offer to review their docs, support their requests in meetings when you believe they're right. This isn't selfless — it's how you build the credit balance you'll need later.\n\nPre-wiring cross-team decisions:\nNever bring a cross-team decision to a group meeting without pre-wiring it. Before the meeting, meet individually with each affected party. Share the proposal. Listen to concerns. Adjust. By the time the group meeting happens, there should be no surprises, and the meeting is really just confirming a decision that was already reached in the hallway.\n\nPre-wiring takes more time than \"just discussing it in the meeting\" but produces dramatically better outcomes:\n• People feel respected when they're consulted early\n• Concerns get surfaced privately where they're easier to address\n• The public meeting becomes fast and unifying instead of contentious\n• You learn who will support you and who won't before it matters\n\nManaging dependencies without being annoying:\nMany PM frustrations are about getting other teams to deliver things you need. The rules:\n• Make your dependencies explicit and agree on them early — never assume\n• Get commitments in writing (a shared doc, an email, a tracked ticket)\n• Follow up gently and consistently, not aggressively and sporadically\n• When something slips, look for ways to help rather than just complain\n• Acknowledge their constraints — the team you depend on has its own priorities, and treating them like a service provider will poison the relationship\n• Escalate rarely — only when a dependency is genuinely blocking critical work and you've tried working it at your level first\n\nConflict resolution with peers:\nYou will disagree with other PMs about scope, priorities, ownership, or direction. Some tactics that work:\n• Resolve disagreements 1:1 before they become public\n• Make the shared objective explicit: \"We both want X — how do we get there?\"\n• Bring data to the conversation; data de-escalates faster than opinions\n• If you can't resolve it, escalate *together* to a shared manager. One-sided escalation damages the relationship\n• Be willing to lose a specific argument to protect the relationship. Relationships compound; individual decisions usually don't\n\nThe hardest test of managing across: when a peer PM's work partially undermines yours, or when your scopes overlap in contested ways. This is where weak PMs start politicking and strong PMs start collaborating. Assume good intent, surface the conflict explicitly, and work toward a resolution you can both defend. The relationship is more valuable than being right about any one thing.",
          exercise:
            "Identify the peer or partner team that is most critical to your success this quarter. Rate your \"favor balance\" with them — are you net positive (they owe you), net negative (you owe them), or neutral? If you're net negative or neutral, what's one thing you could do in the next two weeks to shift it to net positive?",
        },
        {
          id: "communication-and-stakeholders:4-3",
          moduleId: 4,
          title: "Influence Without Authority",
          summary:
            "The five levers PMs actually have — expertise, data, relationships, framing, persistence — and where the line sits between influence and manipulation.",
          content:
            "Influence without authority is the PM's superpower. Unlike engineering managers or executives, PMs typically can't tell anyone what to do. Yet the best PMs regularly move organizations of hundreds of people in coordinated directions. How?\n\nFive levers of influence available to PMs:\n\n1. Expertise: If you are the person in the room who knows the most about the user, the market, or the problem, people will defer to your judgment even without formal authority. This is why deep discovery work, deep data work, and deep customer engagement are so high-leverage for PMs — they build the credibility you'll spend on everything else. Expertise is earned slowly and spent carefully.\n\n2. Data: Data is the great equalizer. A PM with a well-sourced data point can out-argue a senior leader with a strong opinion. The key is that the data has to be real — if you cherry-pick or stretch numbers and get caught, your credibility collapses. Use data honestly, acknowledge what it doesn't say, and bring it to every conversation where it's available.\n\n3. Relationships: Long-term trust with colleagues is worth more than any single argument. The PM who consistently shows up, follows through, admits mistakes, and treats peers fairly accumulates relationship capital that can be spent in difficult moments. Unlike the other levers, relationships compound — what you invest today pays back for years.\n\n4. Framing: How you present an issue shapes what people conclude about it. Two PMs can present the same data and reach different rooms because one framed it better. Framing is not manipulation — it's choosing which aspects of a complex issue to foreground so the audience can engage with what matters most. \"This is a growth opportunity\" and \"This is a risk we're taking\" can describe the same situation, and which frame you lead with changes the conversation.\n\n5. Persistence: Sometimes the right answer is not adopted the first time it's proposed. Or the second. Great PMs keep proposing ideas they believe in, refining them, and waiting for the organizational moment where they land. This is not nagging — it's patient, polite re-introduction of a position as circumstances change. The ability to hold a view over time, without losing conviction or burning relationships, is rare and valuable.\n\nBuilding influence capital over time:\n• Ship things that work. Every successful launch or decision adds to your track record.\n• Be honest about failures. PMs who own their mistakes earn more trust than those who deflect.\n• Do favors. Help colleagues even when you don't need anything back.\n• Be reliable. Follow through on what you commit to. Reliability is rarer than brilliance.\n• Share credit generously. People remember who made them look good.\n\nUsing influence without manipulation:\nThere is a line between influence and manipulation. Influence makes a case honestly and lets the audience decide. Manipulation hides information, plays people against each other, or uses social pressure to force a decision. The short-term gain from manipulation is real; the long-term cost is catastrophic. PMs who manipulate get things done for a while, then suddenly can't get anything done because nobody trusts them anymore. Stay on the right side of that line, even when the temptation is strong.\n\nWhen influence fails:\nSometimes you will fail to persuade. The right decision doesn't get made. You've used every lever and it wasn't enough. Three healthy responses:\n• Disagree and commit. Support the decision publicly even if you argued against it privately.\n• Document your concerns briefly in a neutral way, so that if the decision goes badly, the learning is captured without \"I told you so.\"\n• Save the fight for another day. Not every battle has to be won the first time it's fought.\n\nThe least healthy response — and the one that ends careers — is to passive-aggressively undermine the decision, talk about it negatively behind the scenes, or visibly pout. None of these produce better outcomes; they just reduce your influence for the next round.",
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
          summary:
            "Five principles — BLUF, compress ruthlessly, calibrate confidence, lead with impact, surface risks early — that separate strong exec communication from the kind that gets tuned out.",
          content:
            "Executive communication isn't a different language — it's the same principles from earlier in this course, applied with greater discipline under harder constraints. Executives have more inputs and less time than anyone else in the organization. Every word of their attention is expensive. PMs who understand this communicate effectively with them; PMs who don't get tuned out fast.\n\nFive principles that consistently separate strong exec communication from weak:\n\n1. Bottom line up front (BLUF). Executives want the answer first, the rationale second. Don't walk them through your investigation. Don't build up suspense. Start with \"we should do X\" or \"we have a problem with Y\" and then explain. If you have 90 seconds of their attention, the first 10 seconds should contain the main point.\n\n2. Compress ruthlessly. The more senior the audience, the fewer words you should use. A 6-page narrative for a senior leader should have a half-page executive summary. An email to a VP should be 3 sentences, not 20. An answer in a review meeting should be one sentence unless they ask for more. Compression is a form of respect.\n\n3. Calibrate confidence explicitly. Executives need to know not just what you think but how sure you are. \"We're confident this will increase conversion by 10-15%\" is useful. \"This might help conversion\" is not. State your confidence level with each claim, and be honest about what you don't know. Overstating confidence damages trust when the claim turns out to be wrong. Understating confidence wastes the audience's time because they can't calibrate.\n\n4. Lead with impact, not activity. Execs care about outcomes: what changed, how much, for whom. They do not care about how many hours your team worked or how many features shipped, except as inputs to outcomes. Frame updates in terms of impact on the business or the user, not in terms of team effort.\n\n5. Surface risks before you're asked. If there is something that could go wrong with your project, an executive would rather hear about it from you, in a calm moment, than discover it in a crisis. The instinct to hide risk is natural and almost always wrong. Executives reward PMs who surface problems early because it gives them time to help.\n\nWhat NOT to do in exec communication:\n\n• Long setups: \"So to give you some context, back in Q2 we started looking at...\" No. Start at the point.\n\n• Data dumps: sending a report with 15 charts and no interpretation. The PM's job is to tell the executive what the data means and what to do about it.\n\n• Hedging: \"Well, it's complicated, and there are a lot of factors, and it depends on what you mean...\" This looks thoughtful but reads as evasive. Have a view.\n\n• Unnecessary modesty: \"I don't know if this is the right answer, but...\" Either you think it's right or you don't. If you don't think it's right, why are you proposing it?\n\n• Over-promising: committing to outcomes or dates you can't defend. A single over-promise that misses destroys more credibility than ten honest estimates.\n\nThe exec communication skill that takes longest to develop: saying less. Most PMs learn to compress only after being told multiple times that their docs and updates are too long. The sooner you internalize \"shorter is almost always better for this audience,\" the faster you'll gain effectiveness with senior leaders.",
          exercise:
            "Take a recent email or Slack message you sent to a senior leader. Count the sentences. Now rewrite it with half as many sentences while preserving the main point. What did you cut, and was anything you cut actually necessary?",
        },
        {
          id: "communication-and-stakeholders:5-2",
          moduleId: 5,
          title: "Running Exec Reviews and Decision Meetings",
          summary:
            "Pre-wiring, pre-reads, and disciplined facilitation — how to run a decision meeting where the decision actually gets made and sticks.",
          content:
            "Running a good decision meeting with executives is one of the highest-stakes, highest-leverage activities a PM does. A well-run exec review can unlock a quarter of investment. A poorly-run one can set your project back by months. The difference is usually not the content — it's the preparation and the facilitation.\n\nBefore the meeting: the pre-wire ritual\n\nNever bring an important decision to an exec meeting cold. Before the meeting, meet 1:1 with the key attendees. Walk them through the proposal. Listen to their reactions. Adjust your framing (and sometimes your proposal) based on what you learn. Identify who will support you, who will push back, and where the resistance will come from.\n\nBy the time the actual meeting happens, you should already know roughly what each person will say. The meeting is not where the decision gets made — it's where the decision gets confirmed and formalized. PMs who skip pre-wiring get ambushed, and ambushes in exec meetings end careers.\n\nThe pre-read:\n\nFor any decision meeting worth having, send a pre-read 24-48 hours in advance. It should be short (often a one-pager or a narrative memo) and contain the full argument. In the meeting, assume everyone has read it.\n\nIf you suspect people won't have read it, start the meeting with 10 minutes of silent reading (Amazon-style). This feels awkward but is dramatically more productive than letting people fake-read while you present.\n\nThe agenda:\n\nState the purpose of the meeting explicitly at the start. Is this an information-sharing meeting? A decision meeting? An input-gathering meeting? Mixing these produces terrible meetings because attendees don't know how to engage. If it's a decision meeting, name the decision.\n\nA good exec meeting agenda:\n• Purpose (1 sentence)\n• Context (2 minutes — assuming pre-read was done)\n• Key questions to resolve (5-10 minutes per question)\n• Decision and next steps (last 5 minutes)\n\nFacilitating the room:\n\n• Keep the discussion focused on the key questions. If someone goes off on a tangent, politely redirect: \"That's important — let's park it. Back to whether we should do X.\"\n\n• Give airtime to the quieter attendees. If you notice someone hasn't spoken, invite them in directly: \"Priya, what's your read on this?\"\n\n• Name disagreement openly. If two attendees clearly disagree, surface it: \"It sounds like we have a real difference of view here. Let's go deeper.\" Suppressing disagreement in the room just pushes it into the hallway, where it grows.\n\n• Watch the clock. End with time to confirm the decision. Meetings that run past their time without a conclusion are failures.\n\nMaking the decision stick:\n\nAt the end of the meeting, state the decision and the next steps out loud. \"So: we're going to do X. I'll own the follow-up on A, Priya will handle B, and we'll revisit in two weeks.\" Then send a written summary within an hour. This prevents the \"wait, I thought we decided something different\" problem that plagues meetings without clear closeout.\n\nIf a decision can't be made — because of missing information, unresolved disagreement, or changed context — name that explicitly. \"We're not ready to decide today. Here's what we need, here's when we'll revisit.\" Pretending a non-decision is a decision is worse than admitting the decision didn't happen.\n\nThe worst exec meeting outcomes:\n• Ambiguous decision (everyone leaves with different interpretations)\n• No decision when one was needed (wastes everyone's time)\n• Decision that reverses the next day because someone wasn't aligned\n• Public conflict without resolution (damages relationships)\n• Ran out of time before getting to the key question\n\nAll five of these are mostly preventable with pre-wiring, a clear agenda, and disciplined facilitation.",
          exercise:
            "For your next exec decision meeting, write down: (1) the specific decision being made, (2) who you need to pre-wire before the meeting, (3) what you'll do if the decision can't be reached on the day. If you can't answer any of these, the meeting isn't ready.",
        },
        {
          id: "communication-and-stakeholders:5-3",
          moduleId: 5,
          title: "Handling Disagreement and Building Long-Term Trust",
          summary:
            "How trust compounds across small interactions, what 'disagree and commit' really requires, and the playbook for owning mistakes and recovering reputation.",
          content:
            "The PMs who are effective over the span of a career are the ones who build deep trust with the people around them. Trust isn't built in dramatic moments — it's built in hundreds of small interactions where you could have cut a corner and didn't. And it can be broken in a single moment of carelessness.\n\nHow trust compounds:\n\nEvery interaction either adds to or subtracts from the trust account you have with a given person. When you deliver what you promised, trust goes up. When you miss, trust goes down. When you admit a mistake, trust goes up. When you hide one, trust goes down. When you give credit generously, trust goes up. When you take credit unfairly, trust goes down.\n\nOver years, these small additions and subtractions compound into a reputation. PMs who are trusted by everyone they've worked with have access to opportunities, information, and cooperation that untrusted PMs don't. This is often invisible to junior PMs but becomes painfully obvious around year 5-10 of a career, when opportunities start flowing to the people who have built trust and drying up for those who haven't.\n\nDisagree and commit:\n\nOne of the most important habits for working in high-functioning teams is the ability to disagree and commit. It means: you argue your position honestly, you lose the argument (or win it), and then you support the decision fully regardless of which way it went. You do not undermine it. You do not complain about it to others. You do not slow-walk the execution.\n\nThis is harder than it sounds. When you believe strongly that a decision is wrong, committing to it feels like betrayal. But the alternative — either fighting forever, or committing in appearance while sabotaging in practice — is worse for everyone, including you. The commit part of \"disagree and commit\" is what makes the disagree part psychologically safe. Without it, people stop disagreeing openly because they don't trust the process.\n\nOwning your mistakes:\n\nPMs make mistakes. Shipped bad features, missed launches, misjudged stakeholders, misread data. The mistakes themselves matter less than how you handle them.\n\nHealthy patterns:\n• Acknowledge the mistake clearly, without deflection\n• Explain what you learned and what you'll do differently\n• Move on — don't wallow, don't over-apologize\n• Don't blame others for a decision you were part of\n\nUnhealthy patterns:\n• Denying the mistake happened\n• Quietly rewriting history (\"I always thought this was risky\")\n• Pointing fingers at engineering, design, or leadership\n• Over-apologizing in ways that seek reassurance\n\nThe counterintuitive truth: admitting mistakes builds more trust than never making them. People trust PMs who are honest about what went wrong because it means they can trust what the PM says when things are going well.\n\nFollowing through:\n\nThe single most reliable trust-building habit is following through on what you said you'd do. If you said you'd send a summary by Friday, send it by Friday. If you said you'd look into a bug, come back with what you found. If you can't follow through, communicate that proactively before the deadline.\n\nThis sounds trivial. It isn't. Most people in organizations fail to follow through on a large fraction of their commitments. PMs who reliably follow through are immediately recognized as different, and that difference is disproportionately rewarded over time.\n\nThe reputation recovery playbook:\n\nSometimes you break trust — through a big mistake, a miscommunication, a conflict that escalated. Recovery is possible but requires:\n• Explicit acknowledgment of what happened and your role in it\n• A concrete change in behavior (words without action are worse than nothing)\n• Patience — trust rebuilds over time, not in a single apology\n• Accepting that some relationships won't fully recover, and that's a cost you pay\n\nThe PMs who recover best from trust damage are the ones who take full responsibility without making the recovery about themselves. \"Here's what I did, here's what I'm changing, and here's what I'll do to make sure it doesn't happen again.\" Then they demonstrate the change over weeks and months, not by talking about it but by doing it.\n\nThe long view:\n\nCommunication and stakeholder management are not tactical skills — they are the substrate on which a PM career is built. The specific techniques in this course matter, but what matters more is the orientation: you are playing a long game with the same people, over years and decades. Every interaction is an investment in a relationship, a reputation, and a future you can't yet see. PMs who treat every interaction this way — without becoming calculating or performative — become the PMs that organizations build themselves around.\n\nThat's the outcome this course is aimed at.",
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
