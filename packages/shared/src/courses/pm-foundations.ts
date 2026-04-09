import type { Course } from "../types.js";
import { getContent } from "../generated/content.js";

export const PM_FOUNDATIONS: Course = {
  id: "pm-foundations",
  title: "Product Management Foundations",
  description:
    "A self-paced syllabus in five modules, tailored to your role",
  color: "#C4816E",
  category: "Foundations",
  order: 1,
  difficulty: "beginner",
  estimatedMinutes: 90,
  tags: ["fundamentals", "pm-role", "prioritization", "metrics", "roadmapping"],
  supportsTailoring: true,
  modules: [
    {
      id: 1,
      title: "The PM Role",
      description:
        "Understand what product managers do, the different types of PM roles, and the core toolkit every PM needs.",
      color: "#E07A5F",
      lessons: [
        {
          id: "pm-foundations:1-1",
          moduleId: 1,
          title: "What is Product Management?",
          summary: "Product management is the art of influencing without authority at the intersection of business, technology, and user experience — the PM's job is to ensure the right product gets built for the right audience at the right time.",
          content: getContent("pm-foundations:1-1"),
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
          id: "pm-foundations:1-2",
          moduleId: 1,
          title: "Types of Product Managers",
          summary: "PM roles vary dramatically by company stage and specialization — a startup PM wearing every hat looks nothing like a platform PM obsessing over API contracts, and knowing where you fit shapes which skills to develop.",
          content: getContent("pm-foundations:1-2"),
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
          id: "pm-foundations:1-3",
          moduleId: 1,
          title: "The PM Toolkit",
          summary: "The core PM discipline is a repeatable cycle of Discover, Define, Prioritize, and Measure — not any specific tool, but the underlying habit of continuously learning and shipping in loops.",
          content: getContent("pm-foundations:1-3"),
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
          url: "https://www.amazon.com/INSPIRED-Create-Tech-Products-Customers/dp/1119387507",
        },
        {
          type: "book",
          title: "Cracking the PM Interview",
          author: "Gayle Laakmann McDowell & Jackie Bavaro",
          description:
            "Practical overview of PM roles across different company types, with frameworks for thinking about product problems.",
          url: "https://www.amazon.com/Cracking-PM-Interview-Product-Technology/dp/0984782818",
        },
        {
          type: "article",
          title: "Good Product Manager / Bad Product Manager",
          author: "Ben Horowitz",
          description:
            "The classic essay that shaped how the industry thinks about what separates effective PMs from ineffective ones.",
          url: "https://a16z.com/good-product-manager-bad-product-manager/",
        },
        {
          type: "article",
          title: "What Distinguishes the Top 1% of Product Managers",
          author: "Ian McAllister",
          description:
            "A widely-shared breakdown of the traits and habits that set exceptional PMs apart from the rest.",
          url: "https://ianmcallister.substack.com/p/what-distinguishes-the-top-1-of-product",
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
          id: "pm-foundations:2-1",
          moduleId: 2,
          title: "Why Discovery Matters",
          summary: "Discovery front-loads learning before you commit expensive engineering resources — every hour spent validating whether you have a real problem can save 10-100 hours of building the wrong thing.",
          content: getContent("pm-foundations:2-1"),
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
          id: "pm-foundations:2-2",
          moduleId: 2,
          title: "User Interview Fundamentals",
          summary: "Great interviews ask about past behavior rather than future predictions, and as few as 5-8 well-conducted sessions can surface 80% of the major themes you need to act on.",
          content: getContent("pm-foundations:2-2"),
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
          id: "pm-foundations:2-3",
          moduleId: 2,
          title: "Other Discovery Methods",
          summary: "No single research method gives you the full picture — the strongest product insights come from triangulating across quantitative data, qualitative research, and market analysis to find patterns that repeat across sources.",
          content: getContent("pm-foundations:2-3"),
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
          url: "https://www.amazon.com/Continuous-Discovery-Habits-Discover-Products/dp/1736633309",
        },
        {
          type: "book",
          title: "The Mom Test",
          author: "Rob Fitzpatrick",
          description:
            "Short, actionable guide to asking questions that reveal real user needs instead of polite lies.",
          url: "https://www.amazon.com/Mom-Test-customers-business-everyone/dp/1492180742",
        },
        {
          type: "book",
          title: "Just Enough Research",
          author: "Erika Hall",
          description:
            "A concise primer on research methods — when to use surveys, interviews, usability tests, and analytics.",
          url: "https://www.amazon.com/Just-Enough-Research-Erika-Hall/dp/1937557103",
        },
        {
          type: "article",
          title: "Product Talk",
          author: "Teresa Torres",
          description:
            "Teresa Torres' blog and weekly essays on discovery practices, with real-world examples of opportunity solution trees and experiment design.",
          url: "https://www.producttalk.org/",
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
          id: "pm-foundations:3-1",
          moduleId: 3,
          title: "Why Prioritization is Hard",
          summary: "Prioritization is hard because cognitive traps like HiPPO, recency bias, and sunk cost quietly distort decisions — and the alternative of trying to do everything destroys focus, velocity, and clarity.",
          content: getContent("pm-foundations:3-1"),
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
          id: "pm-foundations:3-2",
          moduleId: 3,
          title: "Prioritization Frameworks",
          summary: "Frameworks like RICE, Value vs. Effort, and MoSCoW are valuable not because they produce a magic answer, but because they force you to make trade-offs explicit rather than letting intuition and politics decide.",
          content: getContent("pm-foundations:3-2"),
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
          id: "pm-foundations:3-3",
          moduleId: 3,
          title: "Communicating Priorities",
          summary: "A prioritization decision is only as good as your ability to communicate it — using Now/Next/Later to convey intent without false precision, and saying 'no' by showing the trade-off rather than just the answer.",
          content: getContent("pm-foundations:3-3"),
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
          url: "https://www.amazon.com/Essentialism-Disciplined-Pursuit-Greg-McKeown/dp/0804137382",
        },
        {
          type: "book",
          title: "Intercom on Product Management",
          author: "Des Traynor & John Collins (Intercom)",
          description:
            "Concise, opinionated essays on saying no, scoping features, and using frameworks to make trade-offs explicit.",
          url: "https://www.amazon.com/Intercom-Product-Management-Traynor-ebook/dp/B00TGWKZRQ",
        },
        {
          type: "article",
          title: "RICE: Simple Prioritization for Product Managers",
          author: "Sean McBride (Intercom)",
          description:
            "The original essay introducing the RICE scoring framework — with worked examples and common pitfalls.",
          url: "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
        },
        {
          type: "article",
          title: "Getting buy-in",
          author: "Lenny Rachitsky (Lenny's Newsletter)",
          description:
            "How top PMs align stakeholders and drive trade-off conversations — including scripts and frameworks for navigating competing priorities.",
          url: "https://www.lennysnewsletter.com/p/getting-buy-in",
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
          id: "pm-foundations:4-1",
          moduleId: 4,
          title: "Outputs vs. Outcomes",
          summary: "Shipping features is not the same as creating value — teams that measure outcomes (behavior changes and business results) instead of outputs (features shipped) build less but create far more impact.",
          content: getContent("pm-foundations:4-1"),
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
          id: "pm-foundations:4-2",
          moduleId: 4,
          title: "OKRs and Goal Setting",
          summary: "OKRs connect inspirational objectives to quantitative key results — but they only work when the KRs measure real outcomes rather than tasks, and when the team reviews them weekly rather than setting and forgetting.",
          content: getContent("pm-foundations:4-2"),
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
          id: "pm-foundations:4-3",
          moduleId: 4,
          title: "Data-Informed Decision Making",
          summary: "Data tells you what is happening and research tells you why, but judgment decides what to do about it — being data-informed means combining all three, not letting dashboards make decisions for you.",
          content: getContent("pm-foundations:4-3"),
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
          url: "https://www.amazon.com/Measure-What-Matters-Google-Foundation/dp/0525536221",
        },
        {
          type: "book",
          title: "Lean Analytics",
          author: "Alistair Croll & Benjamin Yoskovitz",
          description:
            "How to pick the right metric for your stage of growth, avoid vanity metrics, and build a data-informed culture.",
          url: "https://www.amazon.com/Lean-Analytics-Better-Startup-Faster/dp/1449335675",
        },
        {
          type: "book",
          title: "Outcomes Over Output",
          author: "Josh Seiden",
          description:
            "A short, focused read on shifting teams from feature factories to outcome-driven product development.",
          url: "https://www.amazon.com/Outcomes-Over-Output-customer-behavior/dp/1091173265",
        },
        {
          type: "article",
          title: "The North Star Playbook",
          author: "Amplitude",
          description:
            "A comprehensive guide to identifying and using a North Star Metric, with examples from top product companies.",
          url: "https://amplitude.com/resources/north-star-playbook",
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
          id: "pm-foundations:5-1",
          moduleId: 5,
          title: "Product Strategy Basics",
          summary: "Strategy is a set of focused choices about where to play and how to win — if your strategy doesn't tell the team what to say no to, it's not a strategy, it's a list of goals.",
          content: getContent("pm-foundations:5-1"),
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
          id: "pm-foundations:5-2",
          moduleId: 5,
          title: "Roadmapping",
          summary: "A roadmap is a communication tool, not a project plan — use Now/Next/Later to convey priority and sequence without creating false precision about dates that leads to sandbagging or death marches.",
          content: getContent("pm-foundations:5-2"),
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
          id: "pm-foundations:5-3",
          moduleId: 5,
          title: "Stakeholder Alignment",
          summary: "The PM's job is to build enough trust that stakeholders delegate product decisions to you and enough transparency that they feel informed — alignment comes from pre-wiring decisions, speaking each audience's language, and separating feedback rights from decision rights.",
          content: getContent("pm-foundations:5-3"),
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
          url: "https://www.amazon.com/Good-Strategy-Bad-Difference-Matters/dp/0307886239",
        },
        {
          type: "book",
          title: "Playing to Win: How Strategy Really Works",
          author: "A.G. Lafley & Roger Martin",
          description:
            "Introduces the five strategic choices framework (winning aspiration, where to play, how to win) used in the lesson.",
          url: "https://www.amazon.com/Playing-Win-Strategy-Really-Works/dp/142218739X",
        },
        {
          type: "book",
          title: "Escaping the Build Trap",
          author: "Melissa Perri",
          description:
            "How to move from roadmaps full of features to outcome-driven strategy and roadmapping that connects to business results.",
          url: "https://www.amazon.com/Escaping-Build-Trap-Effective-Management/dp/149197379X",
        },
        {
          type: "article",
          title: "Building better product roadmaps",
          author: "Janna Bastow (via Lenny's Newsletter)",
          description:
            "A practical guide to Now/Next/Later roadmaps with real examples, templates, and advice on stakeholder buy-in.",
          url: "https://www.lennysnewsletter.com/p/building-better-roadmaps-janna-bastow",
        },
      ],
    },
  ],
  caseStudyTiers: [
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
  ],
};
