export interface SkillEntry {
  name: string;
  category: "language" | "framework" | "tool" | "other";
  proficiency?: number;
}

export const skills: SkillEntry[] = [
  { name: "TypeScript", category: "language", proficiency: 5 },
  { name: "Python", category: "language", proficiency: 5 },
  { name: "C++", category: "language", proficiency: 3 },
  { name: "SQL", category: "language", proficiency: 4 },
  { name: "React", category: "framework", proficiency: 5 },
  { name: "Next.js", category: "framework", proficiency: 4 },
  { name: "FastAPI", category: "framework", proficiency: 3 },
  { name: "Git", category: "tool", proficiency: 5 },
  { name: "Docker", category: "tool", proficiency: 3 },
  { name: "Figma", category: "other", proficiency: 3 },
];
