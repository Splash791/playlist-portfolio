export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  stack: string[];
  role?: string;
  dateRange: string;
  /** ISO "YYYY-MM", used only for sorting — not shown in the UI. */
  sortDate: string;
  coverImage: string;
  featured?: boolean;
  writeup: {
    problem: string;
    approach: string;
    result: string;
  };
  links?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    slug: "mock-project-one",
    title: "[MOCK: Project One]",
    oneLiner: "[MOCK: One-line description of the most recent, flagship project.]",
    stack: ["TypeScript", "Next.js", "PostgreSQL"],
    role: "Solo",
    dateRange: "Spring 2026",
    sortDate: "2026-03",
    coverImage: "",
    featured: true,
    writeup: {
      problem: "[MOCK: What problem this project solved.]",
      approach: "[MOCK: How it was built and key technical decisions.]",
      result: "[MOCK: The outcome, metrics, or what was learned.]",
    },
    links: [{ label: "GitHub", url: "https://github.com/" }],
  },
  {
    slug: "mock-project-two",
    title: "[MOCK: Project Two]",
    oneLiner: "[MOCK: One-line description of a team project.]",
    stack: ["Python", "FastAPI", "React"],
    role: "Team of 4",
    dateRange: "Fall 2025",
    sortDate: "2025-10",
    coverImage: "",
    featured: true,
    writeup: {
      problem: "[MOCK: What problem this project solved.]",
      approach: "[MOCK: How it was built and key technical decisions.]",
      result: "[MOCK: The outcome, metrics, or what was learned.]",
    },
  },
  {
    slug: "mock-project-three",
    title: "[MOCK: Project Three]",
    oneLiner: "[MOCK: One-line description of a smaller or older project.]",
    stack: ["C++"],
    role: "Solo",
    dateRange: "Spring 2025",
    sortDate: "2025-03",
    coverImage: "",
    featured: false,
    writeup: {
      problem: "[MOCK: What problem this project solved.]",
      approach: "[MOCK: How it was built and key technical decisions.]",
      result: "[MOCK: The outcome, metrics, or what was learned.]",
    },
  },
];
