import {
  Globe,
  Search,
  Target,
  CalendarCheck,
  PenTool,
  Gauge,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const STATS: Stat[] = [
  { value: 140, suffix: "+", label: "Landscaping sites launched" },
  { value: 3.8, decimals: 1, suffix: "x", label: "Average lift in qualified leads" },
  { value: 42, suffix: "%", label: "More booked estimates on average" },
  { value: 1.1, decimals: 1, suffix: "s", label: "Median page load time" },
];

export const TRUSTED = [
  "Miami Elite Landscaping",
  "Green Horizon Lawns",
  "Paradise Outdoor Living",
  "Coastal Landscape Solutions",
  "Luxe Lawn Care",
  "Blue Palm Landscaping",
  "Evergreen Estates",
  "Summit Grounds Co.",
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Conversion-First Web Design",
    description:
      "Enterprise-grade websites engineered around one job: turning visitors into booked estimates. Premium, fast, unmistakably high-end.",
    features: ["Custom design systems", "Mobile-first builds", "A/B-tested layouts"],
  },
  {
    icon: Search,
    title: "Local SEO & Maps Domination",
    description:
      "We put your crews at the top of the map for every neighborhood you serve, with technical SEO that compounds month after month.",
    features: ["Service-area pages", "Google Business Profile", "Schema & Core Web Vitals"],
  },
  {
    icon: Target,
    title: "Lead Generation Systems",
    description:
      "Quote funnels, instant-response forms, and CRM-ready pipelines that capture high-intent homeowners before competitors reply.",
    features: ["Multi-step quote flows", "Lead routing & alerts", "Spam-proof capture"],
  },
  {
    icon: CalendarCheck,
    title: "Booking & Estimate Funnels",
    description:
      "Self-serve scheduling that fills your calendar with qualified site visits while you're out on the job.",
    features: ["Online booking", "Calendar sync", "Automated reminders"],
  },
  {
    icon: PenTool,
    title: "Brand & Logo Identity",
    description:
      "Distinct visual identities that make a two-truck operation look like the most trusted name in the region.",
    features: ["Logo & wordmark", "Color & type systems", "Photography direction"],
  },
  {
    icon: Gauge,
    title: "Performance & Reliability",
    description:
      "Edge-hosted, 99.99% uptime builds that load in under a second and never embarrass you in front of a premium client.",
    features: ["Global edge hosting", "Sub-second loads", "Always-on monitoring"],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: "Luxury" | "Residential" | "Commercial" | "Design-Build" | "Coastal";
  location: string;
  year: string;
  accent: string;
  accentSoft: string;
  tagline: string;
  summary: string;
  image: string;
  services: string[];
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  gallery: string[];
  demoUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "miami-elite-landscaping",
    name: "Miami Elite Landscaping",
    category: "Luxury",
    location: "Miami, FL",
    year: "2026",
    accent: "#10B981",
    accentSoft: "rgba(16,185,129,0.16)",
    tagline: "Luxury estate landscaping for South Florida's finest addresses",
    summary:
      "A flagship rebrand and website for a high-end estate landscaping firm serving Miami's waterfront elite.",
    image: "/portfolio/miami-elite-landscaping.jpg",
    services: ["Web Design", "Brand Identity", "Local SEO", "Booking Funnel"],
    challenge:
      "Miami Elite was winning six-figure estate contracts on reputation alone, but their dated website made them look like a budget crew. Premium prospects bounced before ever seeing the work.",
    solution:
      "We built a cinematic, glassmorphic site with full-bleed estate photography, an instant-quote concierge funnel, and a service-area map covering Miami Beach to Coral Gables — all wrapped in a refined emerald-and-navy identity.",
    results: [
      { value: "+312%", label: "Qualified estate inquiries" },
      { value: "$2.4M", label: "Pipeline in 90 days" },
      { value: "0.9s", label: "Median load time" },
    ],
    gallery: [
      "/portfolio/miami-elite-landscaping.jpg",
      "/portfolio/paradise-outdoor-living.jpg",
      "/portfolio/luxe-lawn-care.jpg",
    ],
  },
  {
    slug: "green-horizon-lawns",
    name: "Green Horizon Lawns",
    category: "Residential",
    location: "Austin, TX",
    year: "2025",
    accent: "#22C55E",
    accentSoft: "rgba(34,197,94,0.16)",
    tagline: "Reliable residential lawn care, reimagined online",
    summary:
      "A conversion-focused residential site with recurring-service plans and a frictionless sign-up flow.",
    image: "/portfolio/green-horizon-lawns.jpg",
    services: ["Web Design", "Lead Gen", "Subscription Plans"],
    challenge:
      "A growing residential crew was drowning in phone tag and losing weekend leads to faster-responding competitors.",
    solution:
      "We launched a clean, trustworthy site with transparent plan pricing, instant online sign-up, and automated lead alerts that route new requests to the crew in seconds.",
    results: [
      { value: "+184%", label: "Online sign-ups" },
      { value: "61%", label: "Less phone tag" },
      { value: "4.9★", label: "Review rating surfaced" },
    ],
    gallery: [
      "/portfolio/green-horizon-lawns.jpg",
      "/portfolio/coastal-landscape-solutions.jpg",
      "/portfolio/blue-palm-landscaping.jpg",
    ],
  },
  {
    slug: "paradise-outdoor-living",
    name: "Paradise Outdoor Living",
    category: "Design-Build",
    location: "Scottsdale, AZ",
    year: "2026",
    accent: "#14B8A6",
    accentSoft: "rgba(20,184,166,0.16)",
    tagline: "Design-build outdoor living spaces that sell themselves",
    summary:
      "An immersive portfolio site showcasing custom pools, pergolas, and outdoor kitchens with a project visualizer.",
    image: "/portfolio/paradise-outdoor-living.jpg",
    services: ["Web Design", "Portfolio System", "Booking Funnel"],
    challenge:
      "Paradise built stunning $150k+ outdoor living projects, but their portfolio lived in a messy photo dump no one could navigate.",
    solution:
      "We created a filterable project gallery with before-and-after sliders, a guided consultation booking funnel, and SEO-rich project stories that rank for high-ticket searches.",
    results: [
      { value: "+267%", label: "Consultation requests" },
      { value: "3.1x", label: "Avg. project value" },
      { value: "Page 1", label: "For 28 keywords" },
    ],
    gallery: [
      "/portfolio/paradise-outdoor-living.jpg",
      "/portfolio/miami-elite-landscaping.jpg",
      "/portfolio/luxe-lawn-care.jpg",
    ],
  },
  {
    slug: "coastal-landscape-solutions",
    name: "Coastal Landscape Solutions",
    category: "Commercial",
    location: "San Diego, CA",
    year: "2025",
    accent: "#0EA5E9",
    accentSoft: "rgba(14,165,233,0.16)",
    tagline: "Commercial grounds management at coastal scale",
    summary:
      "A credibility-first B2B site built to win HOA, resort, and municipal landscaping contracts.",
    image: "/portfolio/coastal-landscape-solutions.jpg",
    services: ["Web Design", "B2B Lead Gen", "Case Study System"],
    challenge:
      "Coastal needed to look like an enterprise partner to land multi-year commercial contracts, but their site read like a residential side-hustle.",
    solution:
      "We delivered a polished corporate presence with capability statements, contract case studies, a service-area map, and an RFP-ready proposal request flow.",
    results: [
      { value: "+$1.8M", label: "Contracts won" },
      { value: "+143%", label: "RFP submissions" },
      { value: "7", label: "New HOA accounts" },
    ],
    gallery: [
      "/portfolio/coastal-landscape-solutions.jpg",
      "/portfolio/blue-palm-landscaping.jpg",
      "/portfolio/green-horizon-lawns.jpg",
    ],
  },
  {
    slug: "luxe-lawn-care",
    name: "Luxe Lawn Care",
    category: "Luxury",
    location: "Naples, FL",
    year: "2026",
    accent: "#6366F1",
    accentSoft: "rgba(99,102,241,0.16)",
    tagline: "White-glove lawn care for luxury communities",
    summary:
      "A membership-style site positioning premium recurring lawn care as a concierge service.",
    image: "/portfolio/luxe-lawn-care.jpg",
    services: ["Web Design", "Brand Identity", "Membership Funnel"],
    challenge:
      "Luxe wanted to charge 2x the local rate but their online presence didn't justify the premium.",
    solution:
      "We crafted an elevated, members-only aesthetic with tiered care plans, a private client portal teaser, and testimonials from gated communities.",
    results: [
      { value: "2.2x", label: "Average ticket" },
      { value: "+96%", label: "Membership sign-ups" },
      { value: "88%", label: "Retention rate" },
    ],
    gallery: [
      "/portfolio/luxe-lawn-care.jpg",
      "/portfolio/miami-elite-landscaping.jpg",
      "/portfolio/paradise-outdoor-living.jpg",
    ],
  },
  {
    slug: "blue-palm-landscaping",
    name: "Blue Palm Landscaping",
    category: "Coastal",
    location: "Tampa, FL",
    year: "2025",
    accent: "#0891B2",
    accentSoft: "rgba(8,145,178,0.16)",
    tagline: "Tropical and coastal landscaping with island energy",
    summary:
      "A vibrant coastal brand and site built around palm installs, tropical design, and salt-tolerant landscaping.",
    image: "/portfolio/blue-palm-landscaping.jpg",
    services: ["Web Design", "Brand Identity", "Local SEO"],
    challenge:
      "Blue Palm had a memorable name but a forgettable, generic website that blended in with every other Florida crew.",
    solution:
      "We leaned into a confident coastal-blue identity, a palm-install gallery, neighborhood service pages, and a fast quote request flow tuned for mobile.",
    results: [
      { value: "+228%", label: "Mobile quote requests" },
      { value: "Top 3", label: "Maps in 5 cities" },
      { value: "+57%", label: "Repeat bookings" },
    ],
    gallery: [
      "/portfolio/blue-palm-landscaping.jpg",
      "/portfolio/coastal-landscape-solutions.jpg",
      "/portfolio/green-horizon-lawns.jpg",
    ],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Luxury",
  "Residential",
  "Commercial",
  "Design-Build",
  "Coastal",
] as const;

export type WhyReason = {
  title: string;
  description: string;
};

export const WHY_REASONS: WhyReason[] = [
  {
    title: "Landscaping is all we do",
    description:
      "We don't dabble in dentists and restaurants. Every layout, funnel, and word is tuned for how homeowners hire landscapers.",
  },
  {
    title: "Designed to win premium clients",
    description:
      "Our sites make a local crew look like the most trusted name in the region — so you can charge what your work is worth.",
  },
  {
    title: "Built on real conversion data",
    description:
      "140+ launches mean we already know which hero, which form, and which proof points book the most estimates.",
  },
  {
    title: "Engineered for speed & SEO",
    description:
      "Edge-hosted, sub-second, and structured to dominate local search — so you're found first and trusted instantly.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We map your services, service areas, and ideal clients, then engineer a site strategy around the jobs you actually want to win.",
  },
  {
    step: "02",
    title: "Brand & Design",
    description:
      "Custom identity and high-fidelity design that positions you as the premium choice — reviewed live, refined fast.",
  },
  {
    step: "03",
    title: "Build & Optimize",
    description:
      "We develop on edge infrastructure with conversion funnels, local SEO, and booking flows wired in from day one.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description:
      "We ship, monitor, and optimize against real lead data — turning your website into a compounding growth asset.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  accent: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "BluePeak rebuilt our site and within three months we were booking estate jobs we'd never have been invited to quote before. It finally looks like what we charge.",
    name: "Marco Alvarez",
    role: "Founder",
    company: "Miami Elite Landscaping",
    accent: "#10B981",
  },
  {
    quote:
      "We went from chasing leads on the phone to waking up with a calendar full of qualified estimates. The funnel just works.",
    name: "Dana Whitfield",
    role: "Owner",
    company: "Green Horizon Lawns",
    accent: "#22C55E",
  },
  {
    quote:
      "Our consultation requests nearly tripled and the average project size jumped. These are the only people I'd let touch our brand.",
    name: "Priya Anand",
    role: "Creative Director",
    company: "Paradise Outdoor Living",
    accent: "#14B8A6",
  },
  {
    quote:
      "They made a regional crew look like a national enterprise. We've since won contracts we never thought we'd be considered for.",
    name: "Greg Sullivan",
    role: "Operations Lead",
    company: "Coastal Landscape Solutions",
    accent: "#0EA5E9",
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Do you only work with landscaping companies?",
    a: "Exclusively. We've launched 140+ landscaping and lawn-care websites, and that focus is exactly why our sites convert better than a generalist agency's. We already know what works in your industry.",
  },
  {
    q: "How long does a project take?",
    a: "Most flagship sites launch in 3–5 weeks. We move in tight, reviewable milestones so you see real design within the first week — no months-long black box.",
  },
  {
    q: "What does a premium site actually cost?",
    a: "Engagements typically range from $6k for a focused launch to $25k+ for a full brand, multi-location, and lead-system build. We scope to ROI — most clients recover the investment within a season.",
  },
  {
    q: "Will my site rank on Google?",
    a: "Local SEO is built into every project: service-area pages, schema, Core Web Vitals, and Google Business Profile optimization. Many clients reach the top 3 in the map pack within a few months.",
  },
  {
    q: "Do you handle hosting and maintenance?",
    a: "Yes. Every site is deployed on global edge infrastructure with 99.99% uptime, automatic backups, and always-on monitoring. You never touch a server.",
  },
  {
    q: "Can you integrate my CRM and booking tools?",
    a: "Absolutely. We wire leads directly into your CRM, calendar, and notification stack so every inquiry is captured and routed the moment it lands.",
  },
];
