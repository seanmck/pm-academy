import type { Course } from "../types.js";
import { getContent } from "../generated/content.js";

export const MS_PM_HISTORY: Course = {
  id: "ms-pm-history",
  title: "History of the PM Role at Microsoft",
  description:
    "How Microsoft invented the Program Manager role in 1984 and shaped product management for the entire tech industry",
  color: "#4A6FA5",
  category: "History",
  order: 4,
  difficulty: "beginner",
  estimatedMinutes: 75,
  tags: [
    "microsoft",
    "history",
    "program-manager",
    "product-management",
    "organizational-design",
  ],
  modules: [
    {
      id: 1,
      title: "Origins: Excel and the First PM",
      description:
        "How a gap in the Mac Excel team led to the invention of the Program Manager role.",
      color: "#5B8C5A",
      lessons: [
        {
          id: "ms-pm-history:1-1",
          moduleId: 1,
          title: "The Problem That Created the Role",
          summary: "The PM role was born because early software teams had no one systematically owning the customer experience — engineers optimized for technical feasibility while design decisions happened by accident or not at all.",
          content: getContent("ms-pm-history:1-1"),
        },
        {
          id: "ms-pm-history:1-2",
          moduleId: 1,
          title: "Jabe Blumenthal and Mac Excel",
          summary: "Jabe Blumenthal created the PM role by separating 'what to build' from 'how to build it' — writing functional specs that described the user experience without dictating implementation, a division of labor that proved extraordinarily productive.",
          content: getContent("ms-pm-history:1-2"),
        },
        {
          id: "ms-pm-history:1-3",
          moduleId: 1,
          title: "The Spec-Writing Culture",
          summary: "The functional specification became the PM's defining artifact because it forced rigorous upfront thinking, created a shared contract across disciplines, and made design debates cheap by moving them from code to paper.",
          content: getContent("ms-pm-history:1-3"),
        },
      ],
      resources: [
        {
          type: "article",
          title: "Recalc or Die: Excel 1.0 Vets Recount a Project That Defied the Odds",
          author: "Todd Bishop",
          description:
            "GeekWire interview with the original Excel team, including details on the development process and team dynamics.",
          url: "https://www.geekwire.com/2015/recalc-or-die-30-years-later-microsoft-excel-1-0-vets-recount-a-project-that-defied-the-odds/",
        },
        {
          type: "article",
          title: "Painless Functional Specifications – Part 1: Why Bother?",
          author: "Joel Spolsky",
          description:
            "The first in Spolsky's classic four-part series on how to write functional specs, rooted in his experience as a Microsoft PM.",
          url: "https://www.joelonsoftware.com/2000/10/02/painless-functional-specifications-part-1-why-bother/",
        },
      ],
    },
    {
      id: 2,
      title: "The Triad Model",
      description:
        "How PM, Dev, and Test operated as three peer disciplines — and the rituals that defined their culture.",
      color: "#E07A5F",
      lessons: [
        {
          id: "ms-pm-history:2-1",
          moduleId: 2,
          title: "PM, Dev, Test: The Three Disciplines",
          summary: "The triad model made customer perspective, implementation quality, and product reliability equal peers at every level of the organization, ensuring that no single discipline could dominate decisions.",
          content: getContent("ms-pm-history:2-1"),
        },
        {
          id: "ms-pm-history:2-2",
          moduleId: 2,
          title: "The Peer Dynamic: Influence Without Authority",
          summary: "Because PMs had no formal authority over developers — who controlled the code — they had to earn influence through the quality of their thinking, producing a meritocracy of ideas that rewarded persuasion over command.",
          content: getContent("ms-pm-history:2-2"),
        },
        {
          id: "ms-pm-history:2-3",
          moduleId: 2,
          title: "The BillG Review",
          summary: "The BillG Review set the cultural standard that PMs must be the most prepared person in any room, with deep technical understanding and clear reasoning — because Gates would read every page and test every claim.",
          content: getContent("ms-pm-history:2-3"),
        },
      ],
      resources: [
        {
          type: "article",
          title: "How to Be a Program Manager",
          author: "Joel Spolsky",
          description:
            "Spolsky's definitive essay on the PM role's history and philosophy, drawn from his years on the Excel team.",
          url: "https://www.joelonsoftware.com/2009/03/09/how-to-be-a-program-manager/",
        },
        {
          type: "article",
          title: "My First BillG Review",
          author: "Joel Spolsky",
          description:
            "A vivid first-person account of presenting to Bill Gates — the intensity, preparation, and intellectual rigor the review demanded.",
          url: "https://www.joelonsoftware.com/2006/06/16/my-first-billg-review/",
        },
      ],
    },
    {
      id: 3,
      title: "The Golden Era: Browser Wars and Windows",
      description:
        "PMs at the center of Microsoft's most important battles — IE, Office, and the peak of PM culture.",
      color: "#F2CC8F",
      lessons: [
        {
          id: "ms-pm-history:3-1",
          moduleId: 3,
          title: "The Browser Wars",
          summary: "The browser wars forced PMs to evolve from spec writers to real-time decision makers, shipping five major releases in four years under intense cross-company pressure and cementing the PM as a high-status role at Microsoft.",
          content: getContent("ms-pm-history:3-1"),
        },
        {
          id: "ms-pm-history:3-2",
          moduleId: 3,
          title: "Steven Sinofsky and the Office Machine",
          summary: "Sinofsky perfected PM discipline at scale through a 'vision/spec cascade' that translated strategy into feature specs into schedules, building the Office PM org into a talent factory whose alumni became leaders across the industry.",
          content: getContent("ms-pm-history:3-2"),
        },
        {
          id: "ms-pm-history:3-3",
          moduleId: 3,
          title: "PM Culture at Its Peak",
          summary: "At its peak, Microsoft's PM culture demanded smart generalists who drove product vision rather than merely coordinating — but the same intellectual intensity and competitive hiring that produced great PMs also bred overconfidence that would cause problems at scale.",
          content: getContent("ms-pm-history:3-3"),
        },
      ],
      resources: [
        {
          type: "book",
          title: "Hardcore Software: Inside the Rise and Fall of the PC Revolution",
          author: "Steven Sinofsky",
          description:
            "First-person history of Microsoft's product development from the 1980s through the 2010s, with deep coverage of how the PM role evolved.",
          url: "https://hardcoresoftware.learningbyshipping.com/about",
        },
        {
          type: "article",
          title: "The Lost Cult of Microsoft Program Managers",
          author: "Scott Berkun",
          description:
            "Berkun's influential essay on the rise and decline of PM culture at Microsoft, written from 9 years of experience on IE and Windows.",
          url: "https://scottberkun.com/2009/the-lost-cult-of-microsoft-program-managers/",
        },
        {
          type: "book",
          title: "Making Things Happen: Mastering Project Management",
          author: "Scott Berkun",
          description:
            "Practical guide to project leadership drawn from Berkun's years as a PM on Internet Explorer and Windows.",
          url: "https://scottberkun.com/making-things-happen/",
        },
      ],
    },
    {
      id: 4,
      title: "Scale, Decline, and Reinvention",
      description:
        "How growth, bureaucracy, and Satya Nadella's reorganization transformed the PM role.",
      color: "#81B29A",
      lessons: [
        {
          id: "ms-pm-history:4-1",
          moduleId: 4,
          title: "Growing Pains: Title Inflation and Bureaucracy",
          summary: "As Microsoft grew from 14,000 to 90,000 employees, 'Program Manager' became a catch-all title applied to any non-engineering role, diluting the PM's authority and replacing bold individual ownership with slow, consensus-driven decision-making.",
          content: getContent("ms-pm-history:4-1"),
        },
        {
          id: "ms-pm-history:4-2",
          moduleId: 4,
          title: "Combined Engineering and the End of the Triad",
          summary: "Eliminating the dedicated test discipline in 2014 broke the 25-year-old triad model, collapsing PM's three peer relationships into two and forcing PMs to adapt to a faster, less structured decision-making dynamic.",
          content: getContent("ms-pm-history:4-2"),
        },
        {
          id: "ms-pm-history:4-3",
          moduleId: 4,
          title: "The Nadella Transformation",
          summary: "Nadella's shift to continuous delivery and growth mindset replaced the PM's core toolkit: comprehensive specs gave way to A/B tests and telemetry, and being the smartest person in the room gave way to being the most curious.",
          content: getContent("ms-pm-history:4-3"),
        },
      ],
      resources: [
        {
          type: "article",
          title: "How Microsoft Does Quality Assurance",
          author: "Gergely Orosz",
          description:
            "Pragmatic Engineer deep-dive on the 2014 SDET elimination and the transition to combined engineering.",
          url: "https://newsletter.pragmaticengineer.com/p/how-microsoft-does-quality-assurance",
        },
        {
          type: "book",
          title: "Hit Refresh",
          author: "Satya Nadella",
          description:
            "Nadella's own account of the cultural and organizational transformation he led at Microsoft starting in 2014.",
          url: "https://www.amazon.com/Hit-Refresh-Rediscover-Microsofts-Everyone/dp/0062652508",
        },
      ],
    },
    {
      id: 5,
      title: "The Modern Era and Industry Legacy",
      description:
        "From cloud-era PMs to the 2023 role split, and how Microsoft's model shaped product management worldwide.",
      color: "#9B72AA",
      lessons: [
        {
          id: "ms-pm-history:5-1",
          moduleId: 5,
          title: "PM in the Cloud Age",
          summary: "Cloud-era PMs became deeply technical in Azure and intensely data-driven in Microsoft 365, shifting from months-long spec cycles to shipping features in days and measuring impact with telemetry rather than debate.",
          content: getContent("ms-pm-history:5-1"),
        },
        {
          id: "ms-pm-history:5-2",
          moduleId: 5,
          title: "The 2023 Split: Product Manager vs. TPM",
          summary: "After nearly 40 years, Microsoft acknowledged that the original PM role had been forcing two fundamentally different jobs — product strategy and technical program execution — into one title, and split them to let each be done well.",
          content: getContent("ms-pm-history:5-2"),
        },
        {
          id: "ms-pm-history:5-3",
          moduleId: 5,
          title: "How Microsoft Shaped Product Management",
          summary: "The insight that someone should own the customer experience full-time, separate from writing code, proved to be one of the most important organizational innovations in software history — and every PM working in tech today inherits that lineage from a marketing manager on the Mac Excel team in 1984.",
          content: getContent("ms-pm-history:5-3"),
        },
      ],
      resources: [
        {
          type: "article",
          title: "PM at Microsoft",
          author: "Steven Sinofsky",
          description:
            "Sinofsky's original description of how the PM role was created and how it evolved, written while he was still at Microsoft.",
          url: "https://web.eecs.umich.edu/~weimerw/2019-481W/readings/PM%20at%20Microsoft%20%E2%80%93%20Steven%20Sinofsky's%20Microsoft%20TechTalk.html",
        },
        {
          type: "article",
          title: "Joel on Software",
          author: "Joel Spolsky",
          description:
            "The blog that spread Microsoft PM practices to an entire generation of software teams — essential reading on specs, PM culture, and software development.",
          url: "https://www.joelonsoftware.com/",
        },
      ],
    },
  ],
};
