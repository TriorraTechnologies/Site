export interface FounderProfile {
  id: string;
  slotLabel: string;
  name: string;
  role: string;
  pillar: string;
  photoUrl: string;
  bio: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface TimelineMilestone {
  phase: string;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  headline: "Three Minds. One Vision. A World of Possibilities.",
  intro:
    "TRIORRA TECHNOLOGIES was founded on a straightforward conviction: complex technology problems are solved best when distinct disciplines operate as a single mind. Rather than separating strategy, software architecture, and artificial intelligence into silos, our three founders unite complementary engineering strengths under one shared standard of craft.",
  philosophy:
    "The name TRIORRA captures this triadic synergy—three perspectives converging into one coherent direction. Every system we design balances clarity for the end user, structural resilience under the hood, and forward-looking intelligence that keeps our partners ahead of change.",
  mission:
    "To empower businesses through intelligent technology, innovative software and meaningful digital experiences.",
  vision:
    "To become a globally recognized technology company creating impactful solutions for the future.",
  founderStory: [
    "TRIORRA began with three technologists who saw a recurring gap in the software industry: agencies often delivered surface-level interfaces without durable engineering, while deep technical teams struggled to translate complex systems into intuitive products.",
    "By bringing together three complementary minds—spanning applied AI & automation, scalable full-stack architecture, and human-centered product engineering—the founders established TRIORRA TECHNOLOGIES to deliver software that is simultaneously intelligent, dependable, and refined.",
    "Every engagement is approached with shared accountability from day one: thoughtful scoping, clean codebases, open-standards tooling, and measurable business outcomes.",
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Unified Craft",
    description:
      "Three perspectives challenge every assumption early, resulting in cleaner architectures and stronger products.",
  },
  {
    title: "Engineering Integrity",
    description:
      "We write maintainable, well-tested, and transparent systems—never shortcuts disguised as finished work.",
  },
  {
    title: "Purposeful Intelligence",
    description:
      "AI and automation are applied where they genuinely improve accuracy, speed, or decision quality.",
  },
  {
    title: "Enduring Partnership",
    description:
      "We communicate plainly, document thoroughly, and build systems designed for long-term ownership.",
  },
];

export const INITIAL_FOUNDERS: FounderProfile[] = [
  {
    id: "founder-1",
    slotLabel: "Founder 01",
    name: "Founder Name [Editable]",
    role: "Co-Founder & Principal Systems / AI Architect [Editable]",
    pillar: "Mind I — Intelligence & Systems",
    photoUrl: "",
    bio: "Editable founder biography placeholder. Describe technical background, focus across artificial intelligence, backend architecture, and engineering leadership.",
  },
  {
    id: "founder-2",
    slotLabel: "Founder 02",
    name: "Founder Name [Editable]",
    role: "Co-Founder & Head of Product Engineering [Editable]",
    pillar: "Mind II — Product & Experience",
    photoUrl: "",
    bio: "Editable founder biography placeholder. Describe expertise across full-stack web and mobile platforms, design systems, and user-centered software delivery.",
  },
  {
    id: "founder-3",
    slotLabel: "Founder 03",
    name: "Founder Name [Editable]",
    role: "Co-Founder & Cloud / Automation Lead [Editable]",
    pillar: "Mind III — Scale & Automation",
    photoUrl: "",
    bio: "Editable founder biography placeholder. Describe leadership across SaaS infrastructure, business process automation, IT strategy, and client delivery.",
  },
];

export const COMPANY_TIMELINE: TimelineMilestone[] = [
  {
    phase: "Foundation",
    title: "Three Minds Unite Around One Vision",
    description:
      "Three founders align around a shared engineering philosophy: unite AI, software craftsmanship, and strategic consulting under TRIORRA TECHNOLOGIES.",
  },
  {
    phase: "Architecture",
    title: "Core Engineering & R&D Blueprints",
    description:
      "Establishment of TRIORRA's reusable technology foundations across Next.js, FastAPI, PostgreSQL, Docker, and private LLM workflows.",
  },
  {
    phase: "Capabilities",
    title: "Full-Spectrum Digital & AI Practice",
    description:
      "Launch of dedicated service practices covering AI/ML, custom software, web & mobile engineering, SaaS platforms, automation, and IT advisory.",
  },
  {
    phase: "Horizon",
    title: "Global Client Partnerships & Intelligent Products",
    description:
      "Scaling impactful software engagements worldwide while advancing proprietary automation and applied AI tooling.",
  },
];
