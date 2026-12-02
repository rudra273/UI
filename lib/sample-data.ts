import type {
  ProductShowcaseItem,
  ShowcaseItem,
} from "@/components/cards/showcase";
import type {
  FaqItem,
  PillarItem,
  TimelineItem,
} from "@/components/sections";

export const DEMO_STATEMENT =
  "Aether brings thoughtful design systems and modern engineering together to build products teams rely on every day.";

export const DEMO_PILLARS: PillarItem[] = [
  {
    id: "workflow",
    title: "Applied Workflows",
    desc: "Automation wired into everyday tools with transparent inputs, clear guardrails, and human review gates.",
    ctaLabel: "Explore pattern",
    href: "#preview",
    illustration: "workflow",
  },
  {
    id: "security",
    title: "Privacy Architecture",
    desc: "Scoped permissions, encrypted boundaries, and auditable access controls designed in from day one.",
    ctaLabel: "Explore pattern",
    href: "#preview",
    illustration: "security",
  },
  {
    id: "delivery",
    title: "Predictable Delivery",
    desc: "Defined milestones, staged releases, and clean documentation so every handover stays effortless.",
    ctaLabel: "Explore pattern",
    href: "#preview",
    illustration: "delivery",
  },
  {
    id: "lifecycle",
    title: "Continuous Stewardship",
    desc: "Live telemetry, regular upgrades, and steady tuning long after the initial release goes live.",
    ctaLabel: "Explore pattern",
    href: "#preview",
    illustration: "lifecycle",
  },
];

export const DEMO_TIMELINE: TimelineItem[] = [
  {
    id: "neural-pipelines",
    n: "01",
    title: "Neural Pipelines",
    desc: "Structured multi-step inference flows with real-time observability, latency budgets, and deterministic fallbacks.",
    art: "ai",
  },
  {
    id: "interface-systems",
    n: "02",
    title: "Interface Systems",
    desc: "Responsive web and mobile applications crafted on shared design tokens, strict typography, and calm motion.",
    art: "product",
  },
  {
    id: "automated-verification",
    n: "03",
    title: "Automated Verification",
    desc: "Continuous end-to-end checks that explore user journeys, inspect API contracts, and surface actionable proof.",
    art: "testing",
  },
  {
    id: "discovery-ranking",
    n: "04",
    title: "Discovery & Ranking",
    desc: "Semantic indexing, structured schemas, and technical performance engineered for modern search visibility.",
    art: "search",
  },
];

export const DEMO_PRODUCTS: ProductShowcaseItem[] = [
  {
    id: "pulse-qa",
    name: "Pulse QA",
    category: "Automated Testing",
    tagline:
      "Autonomous verification that maps user flows and catches regressions before release.",
    href: "#preview",
    image: {
      src: "/products/breaksmith-overview.webp",
      alt: "Pulse QA workspace displaying repository dependency graph",
      width: 2940,
      height: 1604,
    },
    features: [
      {
        title: "Zero-script mapping",
        desc: "Crawls views, forms, and endpoints automatically with zero brittle selectors.",
      },
      {
        title: "Boundary exploration",
        desc: "Tests unusual inputs and real-world state transitions on every revision.",
      },
      {
        title: "Verifiable evidence",
        desc: "Packages reproduction steps, traces, and recorded sessions for every finding.",
      },
    ],
  },
  {
    id: "lumen-study",
    name: "Lumen Study",
    category: "Interactive Learning · Mobile",
    tagline:
      "Guided explanations, visual simulations, and daily study tools in one workspace.",
    href: "#preview",
    image: {
      src: "/products/vidya-banner.webp",
      alt: "Lumen Study mobile learning screens across home, assistant, and explore views",
      width: 1672,
      height: 941,
    },
    features: [
      {
        title: "Step-by-step guidance",
        desc: "Switch cleanly between concise summaries and worked walkthroughs.",
      },
      {
        title: "Interactive labs",
        desc: "Visual diagrams, practice decks, and quick concept checks on mobile.",
      },
      {
        title: "Personal progress",
        desc: "Saved notes, bookmarks, and topic streaks organized in one timeline.",
      },
    ],
  },
  {
    id: "kova-commerce",
    name: "Kova POS",
    category: "Commerce Operations · Mobile",
    tagline:
      "Fast checkout, live stock visibility, and daily margin tracking in a single app.",
    href: "#preview",
    image: {
      src: "/products/storely-banner.webp",
      alt: "Kova POS mobile dashboard, inventory list, and billing screens",
      width: 1672,
      height: 941,
    },
    features: [
      {
        title: "Daily overview",
        desc: "Booked sales, active invoices, and quick counter shortcuts at a glance.",
      },
      {
        title: "Connected catalogue",
        desc: "Every sale updates stock counts and triggers low-inventory thresholds automatically.",
      },
      {
        title: "Clear analytics",
        desc: "Track revenue, net margin, tax summaries, and unit volume in real time.",
      },
    ],
  },
  {
    id: "relay-ops",
    name: "Relay Ops",
    category: "Workflow Platform",
    tagline:
      "Context-aware operational copilots that draft actions inside human checkpoints.",
    href: "#preview",
    image: {
      src: "/products/orbit-ai-demo.webp",
      alt: "Relay Ops workflow copilot interface showing connected tools and approval queue",
      width: 1672,
      height: 941,
    },
    features: [
      {
        title: "Cross-tool context",
        desc: "Reads live records and documents across existing systems without migration.",
      },
      {
        title: "Approval checkpoints",
        desc: "Every state-changing step surfaces affected records for explicit sign-off.",
      },
      {
        title: "Complete audit log",
        desc: "Inspect every suggestion, approval, and tool call from a single timeline.",
      },
    ],
  },
];

export const DEMO_CASE_STUDIES: ShowcaseItem[] = [
  {
    id: "workflow-copilots",
    index: "01",
    category: "AI Architecture",
    meta: "Operations & Automation",
    title: "Context-aware workflow copilots built for everyday operations",
    summary:
      "Designing an orchestration layer that reads context across existing tools, drafts structured actions, and executes safely inside human approvals.",
    href: "#preview",
    ctaLabel: "Read case study",
    image: {
      src: "/case-studies/ai-workflow-engineering.webp",
      alt: "Engineers reviewing system architecture inside a modern studio at dusk",
    },
    tags: ["Orchestration", "Typed connectors", "Human approvals"],
  },
  {
    id: "autonomous-qa",
    index: "02",
    category: "Developer Tools",
    meta: "Software Quality & Testing",
    title: "Pulse QA: Autonomous verification that catches bugs pre-release",
    summary:
      "Building an intelligent testing engine that maps codebases, discovers endpoints, explores live journeys, and delivers reproducible evidence.",
    href: "#preview",
    ctaLabel: "Read case study",
    image: {
      src: "/case-studies/breaksmith.webp",
      alt: "Minimal dark engineering workstation displaying software architecture maps",
    },
    tags: ["Autonomous agents", "Endpoint mapping", "PR analysis"],
  },
  {
    id: "commerce-operations",
    index: "03",
    category: "Mobile Product",
    meta: "Retail & Inventory",
    title: "Unified billing and inventory workspace for busy retail counters",
    summary:
      "Replacing disconnected registers and manual stock books with one fast mobile workspace for checkout, live inventory, and daily profit visibility.",
    href: "#preview",
    ctaLabel: "Read case study",
    image: {
      src: "/case-studies/retail-billing-management.webp",
      alt: "Store manager reviewing inventory and billing on a mobile device at a sunlit counter",
    },
    tags: ["Mobile UX", "Counter speed", "Live inventory"],
  },
];

export const DEMO_FAQS: FaqItem[] = [
  {
    q: "How do I copy one of these components into a new website?",
    a: "Copy the component file from components/atmosphere/, components/cards/, or components/sections/ along with the shared tokens in app/globals.css and lib/motion.ts. Every component is prop-driven and decoupled from brand data.",
  },
  {
    q: "Do the motion components respect reduced-motion preferences?",
    a: "Yes. Global Framer Motion behavior is wrapped in MotionConfig reducedMotion='user', and all CSS drift and timeline keyframes automatically disable under prefers-reduced-motion: reduce.",
  },
  {
    q: "Can I mix and match different atmospheric kits and card styles?",
    a: "Yes. Each atmospheric kit exports the same four primitives (Backdrop, Transition, CardFrame, Text), and all three case study layouts share one ShowcaseItem data interface so you can swap layouts in a single line.",
  },
  {
    q: "How should I swap the placeholder emblem and giant footer wordmark?",
    a: "Replace DemoMark and DemoFadedWordmark in components/DemoBrand.tsx with your target brand's SVG paths, or pass any string directly into the DemoFadedWordmark text prop.",
  },
];
