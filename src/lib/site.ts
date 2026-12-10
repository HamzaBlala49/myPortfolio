export const site = {
  name: "Hamza Balala",
  role: "Software Engineer",
  location: "Mukalla, Yemen",
  timezone: "UTC+3",
  email: "hamzaomarblala@gmail.com",
  linkedin: "https://linkedin.com/in/hamza-omar-balala",
  github: "https://github.com/HamzaBlala49",
  portfolio: "https://hamzaomarbalala.vercel.app",
  availability: "Open to remote roles",
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Systems", href: "#systems" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export type Chapter = {
  id: string;
  index: string;
  label: string;
  scene: string;
};

export const chapters: Chapter[] = [
  {
    id: "hero",
    index: "00",
    label: "BOOT",
    scene: "/pixel/scene-city.svg",
  },
  {
    id: "about",
    index: "01",
    label: "THE ENGINEER",
    scene: "/pixel/scene-workshop.svg",
  },
  {
    id: "systems",
    index: "02",
    label: "THE SYSTEMS",
    scene: "/pixel/scene-server.svg",
  },
  {
    id: "work",
    index: "03",
    label: "THE PROOF",
    scene: "/pixel/scene-gallery.svg",
  },
  {
    id: "contact",
    index: "04",
    label: "THE PORTAL",
    scene: "/pixel/scene-portal.svg",
  },
];

export type Expertise = {
  icon: string;
  title: string;
  description: string;
  accent: string;
};

export const expertise: Expertise[] = [
  {
    icon: "/pixel/icons/architecture.svg",
    title: "Frontend Architecture",
    description:
      "Composable interfaces, clear boundaries and state that stays predictable as products grow.",
    accent: "#4cc9f0",
  },
  {
    icon: "/pixel/icons/performance.svg",
    title: "React & Next.js Performance",
    description:
      "Rendering strategy, performance budgets and measurement — not guesses.",
    accent: "#fee440",
  },
  {
    icon: "/pixel/icons/design.svg",
    title: "Design Systems",
    description:
      "Tokens, primitives and documentation that make consistency the default.",
    accent: "#f15bb5",
  },
  {
    icon: "/pixel/icons/accessibility.svg",
    title: "Accessibility",
    description:
      "Semantic structure, keyboard flows and inclusive defaults from the first commit.",
    accent: "#06d6a0",
  },
  {
    icon: "/pixel/icons/monorepo.svg",
    title: "Monorepos",
    description:
      "Shared packages, clear ownership and tooling that keeps teams moving.",
    accent: "#a78bfa",
  },
  {
    icon: "/pixel/icons/delivery.svg",
    title: "CI/CD",
    description:
      "Automated checks, preview environments and releases that are boring in the best way.",
    accent: "#4cc9f0",
  },
];

export const project = {
  slug: "react-compat-check",
  name: "react-compat-check",
  tagline: "Pre-flight compatibility checks for React upgrades.",
  description:
    "A CLI that catches React upgrade breakage at the dependency layer — before it reaches CI. It checks peer dependency ranges across projects and monorepos, suggests upgrade targets, and can apply them.",
  tags: ["TypeScript", "CLI", "npm", "Monorepos", "CI"],
  github: "https://github.com/HamzaBlala49/react-compat-check",
  npm: "https://www.npmjs.com/package/react-compat-check",
  site: "https://hamzablala49.github.io/react-compat-check/",
  stars: 21,
} as const;

export const terminalLines = [
  { prompt: true, text: "npx react-compat-check@latest --target 19" },
  { tone: "muted", text: "" },
  { tone: "muted", text: "React Compatibility Report" },
  { tone: "muted", text: "Current React 18.2.0 → Target 19.2.0" },
  { tone: "muted", text: "Lockfile package-lock.json · 1 workspace" },
  { tone: "muted", text: "" },
  { tone: "ok", text: "✓ 12 compatible" },
  { tone: "bad", text: "✕ 2 incompatible" },
  { tone: "muted", text: "" },
  { tone: "plain", text: "react-final-form   6.5.9   → 7.0.0" },
  { tone: "plain", text: "react-select       5.8.0   → 5.9.0" },
  { tone: "muted", text: "" },
  { tone: "ok", text: "2 packages can be upgraded automatically." },
] as const;

export const caseStudyMeta = {
  role: "Design & engineering",
  year: "2025 — 2026",
  type: "Open-source developer tool",
  stack: "TypeScript · Node.js · npm · GitHub Actions",
} as const;
