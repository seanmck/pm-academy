import type { CaseStudyTier } from "./types.js";

export const CASE_STUDY_TIERS: CaseStudyTier[] = [
  {
    id: "foundations",
    title: "Foundations Case Study",
    description:
      "Pull together core PM skills — prioritization, discovery, stakeholder communication, and product judgment — in an integrated simulation.",
    prerequisiteModules: [1, 2, 3],
    scenarios: [
      {
        id: "engagement-crisis",
        tierId: "foundations",
        title: "The Engagement Crisis",
        premise:
          "Your B2B project management tool's usage dropped 18%. Three enterprise customers are evaluating competitors. The board wants a plan in 5 days.",
        briefing:
          "You are the PM for a mid-stage B2B project management tool. Over the past 6 weeks, weekly active usage has dropped 18% across your enterprise segment. Three of your top-10 accounts have started evaluating competitors — your CS team flagged renewal risk.\n\nThe board has scheduled a review in 5 days and expects a concrete action plan. Your engineering team has capacity for one major initiative this quarter.\n\nYour stakeholders are split:\n- Jordan (Head of Sales) is pushing hard for a new AI-powered project forecasting feature — a competitor just launched one and prospects keep asking about it.\n- Priya (Head of Customer Success) wants the team focused on reliability and performance fixes. She's hearing complaints about slow load times and lost data.\n- Kai (Lead Designer) has been advocating for a UX overhaul of the core workflow, arguing the product has become cluttered.\n\nYou have access to NPS data, usage analytics, and can request customer interviews. The clock is ticking.",
        competencies: [
          "Prioritization",
          "Discovery & Research",
          "Stakeholder Management",
          "Communication",
          "Tradeoff Articulation",
        ],
        keyTensions:
          "Sales wants an AI feature, CS wants reliability fixes, Design wants a UX overhaul. Data reveals the answer isn't what anyone assumed.",
        stakeholders: [
          { name: "Dana", role: "CEO" },
          { name: "Jordan", role: "Head of Sales" },
          { name: "Priya", role: "Head of Customer Success" },
          { name: "Kai", role: "Lead Designer" },
          { name: "Marcus", role: "Head of Engineering" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "pricing-revolt",
        tierId: "foundations",
        title: "The Pricing Revolt",
        premise:
          "Your pricing change from flat-rate to usage-based leaked early. Your community forum is on fire. Your most vocal power users are the ones who'll pay more.",
        briefing:
          "You are the PM at a developer tools company that's been on a flat-rate pricing model since launch. The company has decided to move to usage-based pricing — it's the right long-term move, as the current model is unsustainable at scale.\n\nBut the announcement leaked two weeks early. Your community forum exploded overnight. The most vocal critics are your power users — the same people who write blog posts about your product, speak at conferences, and drive word-of-mouth growth.\n\nYour stakeholders:\n- Aisha (CMO) wants to walk back the change entirely and 'revisit later' to stop the bleeding.\n- Raj (CFO) says the old model loses money on your top 20% of users and the change is non-negotiable.\n- Lin (Head of Developer Relations) is getting DMs from community leaders threatening to switch.\n- Marcus (Head of Engineering) says a hybrid grandfather clause is technically feasible but would take 3 weeks.\n\nThe board meets in 4 days. You need a recommendation.",
        competencies: [
          "Communication",
          "Stakeholder Management",
          "Customer Empathy",
          "Strategic Thinking",
          "Tradeoff Articulation",
        ],
        keyTensions:
          "The users who are angriest are also your best evangelists. Walking it back solves today but creates a worse problem later.",
        stakeholders: [
          { name: "Aisha", role: "CMO" },
          { name: "Raj", role: "CFO" },
          { name: "Lin", role: "Head of Developer Relations" },
          { name: "Marcus", role: "Head of Engineering" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "cofounder-idea",
        tierId: "foundations",
        title: "The Co-founder's Idea",
        premise:
          "Your CTO built a prototype over the weekend that the engineering team loves. It solves no known user problem and conflicts with your planned initiative.",
        briefing:
          "You are a PM at a Series B startup. Over the weekend, your CTO Alex built a working prototype of a real-time collaboration feature. The engineering team is buzzing — it's technically elegant and they're excited to build on it.\n\nThe problem: your discovery work over the past month identified a completely different priority — improving the onboarding flow, which has a 60% drop-off rate. You've already scoped the work with design and engineering was supposed to start next sprint.\n\nAlex outranks you. He's well-liked by the team and the board. He hasn't asked for your opinion — he's already shown the demo to the CEO, who called it 'impressive.'\n\nYour stakeholders:\n- Alex (CTO/Co-founder) is excited and wants to ship in 6 weeks.\n- Dana (CEO) is intrigued but hasn't committed resources.\n- Kai (Lead Designer) privately told you the prototype ignores several UX problems.\n- The engineering team (8 people) is split — some are excited, some are frustrated their sprint plan is at risk.\n\nYou need to navigate this without damaging your relationship with Alex or losing the team's trust.",
        competencies: [
          "Influence Without Authority",
          "Stakeholder Management",
          "Discovery & Research",
          "Communication",
          "Prioritization",
        ],
        keyTensions:
          "Hierarchy vs. product discipline. Enthusiasm vs. evidence. Relationship preservation vs. doing the right thing.",
        stakeholders: [
          { name: "Alex", role: "CTO / Co-founder" },
          { name: "Dana", role: "CEO" },
          { name: "Kai", role: "Lead Designer" },
          { name: "Sam", role: "Senior Engineer" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "frankenstein-feature",
        tierId: "foundations",
        title: "The Frankenstein Feature",
        premise:
          "A feature has evolved into a monster — 14 config options, 3 redundant workflows, 30% of support tickets. Your VP says 'simplify it.'",
        briefing:
          "You are the PM for the Reporting module of an enterprise analytics platform. Over 3 years, the custom report builder has grown into a beast: 14 configuration options, 3 overlapping workflows for similar tasks, and it generates 30% of all support tickets.\n\nUsage data shows 80% of users only use 2 of the 14 options. But three large enterprise customers — representing $2.4M ARR combined — rely heavily on the obscure options. One of them has it written into their contract.\n\nYour VP, Nadia, has given you a clear mandate: 'Simplify the report builder. Make it something we're proud of.'\n\nYour stakeholders:\n- Nadia (VP of Product) wants bold simplification and is willing to accept some risk.\n- Jordan (Head of Sales) is terrified of churning the three enterprise accounts.\n- Priya (Head of CS) says the support burden is unsustainable and her team is burning out.\n- Marcus (Head of Engineering) estimates a full rebuild at 4 months, or incremental improvements at 2 months.\n\nYou need a plan that simplifies without catastrophic churn.",
        competencies: [
          "Prioritization",
          "Data & Metrics",
          "Stakeholder Management",
          "Customer Empathy",
          "Risk Management",
        ],
        keyTensions:
          "What's right for the product vs. what specific customers paid for. Speed of simplification vs. risk of churn.",
        stakeholders: [
          { name: "Nadia", role: "VP of Product" },
          { name: "Jordan", role: "Head of Sales" },
          { name: "Priya", role: "Head of Customer Success" },
          { name: "Marcus", role: "Head of Engineering" },
        ],
        estimatedMinutes: 20,
      },
    ],
  },
  {
    id: "intermediate",
    title: "Intermediate Case Study",
    description:
      "Layer in metrics thinking, strategic tradeoffs, and cross-functional complexity to test your growing PM toolkit.",
    prerequisiteModules: [1, 2, 3, 4, 5],
    scenarios: [
      {
        id: "metric-that-moved",
        tierId: "intermediate",
        title: "The Metric That Moved",
        premise:
          "Your new onboarding flow increased activation by 40%. The CEO wants a press release. But Day 14 retention is trending down.",
        briefing:
          "You are the Growth PM at a B2C productivity app. Two weeks ago, you launched a redesigned onboarding flow. The results look incredible: Day 1 activation is up 40% compared to the control group.\n\nThe CEO, Dana, is thrilled and wants to put out a press release. Your Head of Marketing is already drafting the copy. The team that built it is feeling great.\n\nBut you've noticed something concerning: Day 14 retention for the new cohort is trending 8% lower than the control. It's early — the data isn't statistically significant yet — but the trend line is clear. Your data analyst, Mei, flagged it to you privately and says 'it could be a novelty effect — the new flow is flashier but might not be teaching users the right habits.'\n\nYour stakeholders:\n- Dana (CEO) wants the press release out this week.\n- Aisha (Head of Marketing) has already briefed two journalists.\n- Kai (Lead Designer) is proud of the work and sensitive to criticism.\n- Mei (Data Analyst) recommends waiting 2 more weeks for conclusive data.\n- Marcus (Head of Engineering) has already started optimizing the new flow for performance.\n\nYou need to decide what to do about the press release, the retention signal, and how to communicate to the team.",
        competencies: [
          "Data & Metrics",
          "Communication",
          "Stakeholder Management",
          "Risk Management",
          "Strategic Thinking",
        ],
        keyTensions:
          "Celebrating a win vs. questioning it. Short-term metrics vs. long-term health. Certainty vs. patience.",
        stakeholders: [
          { name: "Dana", role: "CEO" },
          { name: "Aisha", role: "Head of Marketing" },
          { name: "Kai", role: "Lead Designer" },
          { name: "Mei", role: "Data Analyst" },
          { name: "Marcus", role: "Head of Engineering" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "compliance-cliff",
        tierId: "intermediate",
        title: "The Compliance Cliff",
        premise:
          "New regulation requires significant product changes in 90 days. But you're mid-way through your biggest feature launch — tied to the team's OKRs.",
        briefing:
          "You are the PM for a fintech platform's core payments product. A new financial regulation was just announced that requires significant changes to your transaction processing and data handling. Non-compliance in 90 days means fines of up to $500K/month and potential app store removal.\n\nThe timing is terrible. Your team is 60% through building the company's most ambitious feature — a real-time payments dashboard that's the centerpiece of this quarter's OKRs. The CEO presented it to investors last month. The launch is in 6 weeks.\n\nYour engineering lead estimates the compliance work at 8-10 weeks with the full team. You can't do both.\n\nYour stakeholders:\n- Dana (CEO) hasn't fully grasped the compliance timeline and is focused on the investor narrative.\n- Elena (General Counsel) says non-compliance is not an option and wants engineering to drop everything.\n- Marcus (Head of Engineering) says the team can do both if they cut scope on the dashboard — but the cuts would gut the core value prop.\n- Raj (CFO) is running numbers on what a delay means for Q3 revenue targets.\n\nYou need a recommendation for the leadership team meeting tomorrow morning.",
        competencies: [
          "Prioritization",
          "Risk Management",
          "Communication",
          "Strategic Thinking",
          "Tradeoff Articulation",
        ],
        keyTensions:
          "Legal hard deadline vs. business commitments. The OKR you can't hit vs. the consequence you can't ignore.",
        stakeholders: [
          { name: "Dana", role: "CEO" },
          { name: "Elena", role: "General Counsel" },
          { name: "Marcus", role: "Head of Engineering" },
          { name: "Raj", role: "CFO" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "ai-pivot",
        tierId: "intermediate",
        title: "The AI Pivot",
        premise:
          "The CEO mandates AI integration across all products within a quarter. Your users are operations managers who want control and transparency.",
        briefing:
          "You are the PM for the Reporting & Analytics module of an enterprise operations platform. Your CEO, Dana, just returned from a tech conference and has mandated that every product team integrate AI capabilities within this quarter. She wants a demo in 4 weeks for the board.\n\nYour users are operations managers at manufacturing and logistics companies. They value control, transparency, and predictability. They're skeptical of black-box AI — they need to explain every number to regulators and auditors.\n\nYour team has no ML experience. Your data infrastructure wasn't built for real-time inference.\n\nYour stakeholders:\n- Dana (CEO) is excited and says 'every competitor is doing this — we can't be left behind.'\n- Marcus (Head of Engineering) is skeptical and says a real AI feature needs 6 months minimum.\n- Priya (Head of CS) says her enterprise clients have explicitly asked for 'no AI surprises.'\n- Kai (Lead Designer) sees an opportunity for intelligent defaults and smart suggestions that augment rather than replace.\n\nYou have 4 weeks to show something at the board meeting. What do you build?",
        competencies: [
          "Strategic Thinking",
          "Stakeholder Management",
          "Customer Empathy",
          "Communication",
          "Influence Without Authority",
        ],
        keyTensions:
          "Executive enthusiasm vs. user skepticism. Speed of demo vs. quality of insight. Building something real vs. something showy.",
        stakeholders: [
          { name: "Dana", role: "CEO" },
          { name: "Marcus", role: "Head of Engineering" },
          { name: "Priya", role: "Head of Customer Success" },
          { name: "Kai", role: "Lead Designer" },
        ],
        estimatedMinutes: 20,
      },
      {
        id: "international-launch",
        tierId: "intermediate",
        title: "The International Launch",
        premise:
          "Your US-only product is expanding to Europe because a competitor launched there. Your team has never done an international launch.",
        briefing:
          "You are the PM for a US-based SaaS product that's expanding to Europe this quarter. The decision was accelerated because your main competitor launched in the EU two months ago and is already signing deals with prospects your sales team had been nurturing.\n\nThe product needs localization (4 languages), GDPR compliance work, EU payment processing, and timezone/currency features. Your team of 6 engineers has never done an international launch.\n\nYour stakeholders:\n- Dana (CEO) wants to announce EU availability at a conference in 8 weeks.\n- Jordan (Head of Sales) has already been talking to EU prospects and hinting at a launch date.\n- Elena (General Counsel) says GDPR compliance alone could take 6 weeks if done properly.\n- Marcus (Head of Engineering) is researching build vs. buy for payment processing and localization.\n- Aisha (Head of Marketing) needs 3 weeks lead time to prepare go-to-market materials.\n\nSales is eager, legal is cautious, engineering is uncertain. You need a launch plan that balances speed with readiness.",
        competencies: [
          "Risk Management",
          "Prioritization",
          "Strategic Thinking",
          "Communication",
          "Tradeoff Articulation",
        ],
        keyTensions:
          "Speed vs. readiness. Sales promises vs. product reality. Full localization vs. MVP entry.",
        stakeholders: [
          { name: "Dana", role: "CEO" },
          { name: "Jordan", role: "Head of Sales" },
          { name: "Elena", role: "General Counsel" },
          { name: "Marcus", role: "Head of Engineering" },
          { name: "Aisha", role: "Head of Marketing" },
        ],
        estimatedMinutes: 20,
      },
    ],
  },
  {
    id: "advanced",
    title: "Advanced Case Study",
    description:
      "Navigate large-organization dynamics — cross-team politics, platform decisions, launch reviews, and operating at scale.",
    prerequisiteModules: [1, 2, 3, 4, 5],
    scenarios: [
      {
        id: "reorg-shuffle",
        tierId: "advanced",
        title: "The Reorg Shuffle",
        premise:
          "A reorg moved your team to a new org with different priorities. Your new VP questions the feature you've been building for 8 months.",
        briefing:
          "You are a senior PM at a large tech company. Last week, a reorg moved your team from the Consumer division to the Enterprise division. Your new VP, Nadia, has a very different vision than your previous leadership.\n\nYou've been building a collaboration feature for 8 months. It's currently in beta with 50,000 users and showing strong engagement metrics. But Nadia's priorities are enterprise sales enablement, not consumer collaboration.\n\nIn your first 1:1, Nadia said: 'I've looked at your roadmap and I'm not sure this collaboration thing fits our new charter. Can you make the case for why we should continue?'\n\nYour stakeholders:\n- Nadia (new VP) is skeptical but open-minded. She values data and revenue impact.\n- Your team (12 people) is anxious about the reorg and worried their work might be cancelled.\n- Alex (Engineering Director) has been your partner on this project and feels personally invested.\n- Jordan (Enterprise Sales Lead) sees potential to reposition the feature for enterprise use cases.\n- 50,000 beta users who will notice if the feature disappears.\n\nYou have a presentation slot at Nadia's staff meeting in 3 days.",
        competencies: [
          "Communication",
          "Strategic Thinking",
          "Influence Without Authority",
          "Stakeholder Management",
          "Data & Metrics",
        ],
        keyTensions:
          "Navigating reorgs, reframing work for new leadership, protecting in-flight work, organizational storytelling.",
        stakeholders: [
          { name: "Nadia", role: "VP of Product (new)" },
          { name: "Alex", role: "Engineering Director" },
          { name: "Jordan", role: "Enterprise Sales Lead" },
          { name: "Chen", role: "Beta Program Manager" },
        ],
        estimatedMinutes: 25,
      },
      {
        id: "cannibalization-question",
        tierId: "advanced",
        title: "The Cannibalization Question",
        premise:
          "Your feature would significantly improve your product — but an adjacent product team argues it undermines their sales.",
        briefing:
          "You are a PM at a large software company. You own the Productivity Suite, and you've developed a feature that adds lightweight project management capabilities. User research shows it's the #1 requested feature.\n\nThe problem: your company also sells a standalone Project Management product, and that team — led by PM rival Taylor — argues your feature will cannibalize their revenue. Taylor has escalated to your shared SVP.\n\nYou've been asked to present at a cross-divisional review next week.\n\nYour stakeholders:\n- Nadia (SVP, shared executive) will make the final call. She values company-level thinking.\n- Taylor (PM, Project Management product) is preparing a counter-presentation showing revenue risk.\n- Jordan (Sales, your product) says bundling PM features would increase average deal size by 15%.\n- Raj (Finance) has modeled scenarios showing net revenue impact is positive for the company, but negative for Taylor's team.\n- Your users (surveyed 2,000) ranked this feature as their top request.\n\nYou need to make a compelling case that addresses the cannibalization concern head-on.",
        competencies: [
          "Strategic Thinking",
          "Communication",
          "Data & Metrics",
          "Stakeholder Management",
          "Tradeoff Articulation",
        ],
        keyTensions:
          "Internal cannibalization analysis, cross-team politics, executive communication, strategic framing.",
        stakeholders: [
          { name: "Nadia", role: "SVP" },
          { name: "Taylor", role: "PM, Project Management" },
          { name: "Jordan", role: "Head of Sales" },
          { name: "Raj", role: "Finance Lead" },
        ],
        estimatedMinutes: 25,
      },
    ],
  },
];
