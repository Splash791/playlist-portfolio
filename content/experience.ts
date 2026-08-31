export interface ExperienceEntry {
  slug: string;
  role: string;
  company: string;
  dateRange: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    slug: "mock-swe-intern",
    role: "[MOCK: Software Engineering Intern]",
    company: "[MOCK: Company Name]",
    dateRange: "Summer 2025",
    location: "[MOCK: City, State]",
    summary: "[MOCK: One or two sentences on the team and scope of the role.]",
    highlights: [
      "[MOCK: A specific, measurable achievement.]",
      "[MOCK: A second achievement or responsibility.]",
    ],
  },
];
