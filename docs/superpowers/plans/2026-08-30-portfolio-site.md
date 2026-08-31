# Playlist Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Next.js "streaming profile" portfolio site described in `docs/superpowers/specs/2026-08-30-portfolio-design.md` — a home page plus five `/playlist/[slug]` pages, styled as a music app, backed by local TypeScript content files with clearly-marked mock content standing in for Tyler's real material.

**Architecture:** Next.js 14 App Router + TypeScript + Tailwind CSS. Content lives in typed `content/*.ts` modules; `lib/content-helpers.ts` and `lib/geo.ts` hold pure selector/projection logic; `components/*` hold presentational and lightly-interactive UI; `app/*` wires routes together. No backend, no CMS, no real image assets — every image slot uses an empty string, which `CoverImage`/`Hero` render as a dashed-border placeholder per the spec's anti-gradient rule.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript 5, Tailwind CSS 3, Vitest + Testing Library (jsdom) for unit/component tests.

## Global Constraints

- No gradient "cover art" anywhere — an empty `coverImage`/`coverPhoto` string always renders a dashed-border `[photo]` placeholder, never a gradient. (spec: "What to avoid")
- No uniform card grids — the home Playlists shelf gives the Travel Log card a larger `size="lg"` slot than the rest; the Travel Log page uses an asymmetric feed, not a grid. (spec: "What to avoid", "Travel Log playlist")
- All placeholder copy is wrapped in `[MOCK: ...]` and lives only inside `content/*.ts` files — never inside a component or page file. (spec: "Open items")
- No emoji in UI copy. UI font is Space Grotesk (`--font-sans`); serif accent is Source Serif 4 (`--font-serif`), used for About Me body text and Travel Log place names only.
- Palette is fixed to the CSS variables below — do not substitute different hex values:
  `--bg:#14110d; --bg-elevated:#1e1a15; --bg-light:#f6efe4; --text-primary:#f3ede2; --text-muted:#a89e8d; --accent:#e0703a; --accent-hover:#ec8355; --success:#7fb896;`
- Player bar ships as static, non-interactive chrome in this plan (no "now playing" state machine, no real prev/next wiring) — that is out of scope here per the spec's resolved stretch-goal decision.
- Sidebar accordion allows only one playlist expanded at a time.
- TDD is applied where it earns its keep: pure logic (`lib/*.ts`, data invariants in `content/*.ts`) and stateful interactive components (`Sidebar`, `TrackRow`, `CoverImage`'s branching) get unit tests written first. Presentational composition and page-level routing (`Hero`, `PlaylistCard`, `app/**/page.tsx`) are verified by `next build` + `tsc --noEmit` + a manual browser walkthrough in the final task, consistent with the spec's "simple to build" priority and this project's UI-verification requirement.
- Every internal link between a sidebar sub-row / Top Track and its full entry uses a `#slug` (or `#slugified-name`) URL fragment matching an `id` set on the corresponding `TrackRow`, so the browser's native anchor scrolling takes you to the right row (it does not auto-expand the row — that's an acceptable v1 simplification, not a bug).

---

### Task 1: Project scaffold & tooling

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `app/globals.css`
- Create: `app/layout.tsx` (stub, replaced in Task 9)
- Create: `app/page.tsx` (stub, replaced in Task 10)
- Create: `.gitignore`

**Interfaces:**
- Consumes: nothing (first task).
- Produces: a working Next.js + TS + Tailwind + Vitest toolchain. Later tasks rely on the `@/*` import alias (mapped to the repo root), the Tailwind color tokens (`bg`, `bg-elevated`, `bg-light`, `text-primary`, `text-muted`, `accent`, `accent-hover`, `success`) and font tokens (`font-sans`, `font-serif`).

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "playlist-portfolio",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "^14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.4.8",
    "@testing-library/react": "^16.0.0",
    "@types/node": "^20.14.15",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "jsdom": "^24.1.1",
    "postcss": "^8.4.40",
    "tailwindcss": "^3.4.7",
    "typescript": "^5.5.4",
    "vitest": "^2.0.5"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.mjs`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};
export default nextConfig;
```

- [ ] **Step 4: Create `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        "bg-light": "var(--bg-light)",
        "text-primary": "var(--text-primary)",
        "text-muted": "var(--text-muted)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        success: "var(--success)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 5: Create `postcss.config.js`**

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 6: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
```

- [ ] **Step 7: Create `vitest.setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 8: Create `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #14110d;
  --bg-elevated: #1e1a15;
  --bg-light: #f6efe4;
  --text-primary: #f3ede2;
  --text-muted: #a89e8d;
  --accent: #e0703a;
  --accent-hover: #ec8355;
  --success: #7fb896;
}

body {
  background-color: var(--bg);
  color: var(--text-primary);
}
```

- [ ] **Step 9: Create stub `app/layout.tsx` and `app/page.tsx` so the build has something to compile**

`app/layout.tsx`:

```tsx
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

`app/page.tsx`:

```tsx
export default function Home() {
  return <main>Playlist Portfolio</main>;
}
```

- [ ] **Step 10: Create `.gitignore`**

```
node_modules
.next
.vercel
*.local
.DS_Store
```

- [ ] **Step 11: Install dependencies**

Run: `npm install`
Expected: installs without errors, creates `package-lock.json`.

- [ ] **Step 12: Verify the toolchain**

Run: `npm run typecheck && npm run build`
Expected: both succeed; build output confirms a static `/` route.

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js + TS + Tailwind + Vitest toolchain"
```

---

### Task 2: Content data files + invariant tests

**Files:**
- Create: `content/about.ts`
- Create: `content/projects.ts`
- Create: `content/experience.ts`
- Create: `content/skills.ts`
- Create: `content/travel.ts`
- Create: `content/playlists.ts`
- Test: `content/content.test.ts`

**Interfaces:**
- Consumes: nothing beyond the toolchain from Task 1.
- Produces: `AboutTrack`, `Project` (with `sortDate: string` in `"YYYY-MM"` format, added beyond the spec's suggested shape purely for chronological sorting — the human-facing `dateRange` string is unaffected), `ExperienceEntry`, `SkillEntry`, `TravelEntry`, `PlaylistMeta` types and their arrays (`aboutTracks`, `projects`, `experienceEntries`, `skills`, `travelEntries`, `PLAYLISTS`) — all later tasks import from these exact module paths.

- [ ] **Step 1: Write the failing invariants test**

`content/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import { experienceEntries } from "./experience";
import { travelEntries } from "./travel";
import { aboutTracks } from "./about";
import { skills } from "./skills";
import { PLAYLISTS } from "./playlists";

function uniqueSlugs(items: { slug: string }[]) {
  return new Set(items.map((i) => i.slug)).size === items.length;
}

describe("content invariants", () => {
  it("has at least 3 projects with unique slugs", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    expect(uniqueSlugs(projects)).toBe(true);
  });

  it("has at least 1 experience entry with unique slugs", () => {
    expect(experienceEntries.length).toBeGreaterThanOrEqual(1);
    expect(uniqueSlugs(experienceEntries)).toBe(true);
  });

  it("has at least 2 travel entries with unique slugs", () => {
    expect(travelEntries.length).toBeGreaterThanOrEqual(2);
    expect(uniqueSlugs(travelEntries)).toBe(true);
  });

  it("has exactly 3 about tracks", () => {
    expect(aboutTracks.length).toBe(3);
  });

  it("covers language, framework, and tool skill categories", () => {
    const categories = new Set(skills.map((s) => s.category));
    expect(categories.has("language")).toBe(true);
    expect(categories.has("framework")).toBe(true);
    expect(categories.has("tool")).toBe(true);
  });

  it("defines metadata for every playlist route", () => {
    const slugs = PLAYLISTS.map((p) => p.slug).sort();
    expect(slugs).toEqual(["about", "experience", "projects", "skills", "travel"]);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run content/content.test.ts`
Expected: FAIL — the imported modules (`./projects`, `./experience`, etc.) don't exist yet.

- [ ] **Step 3: Create `content/about.ts`**

```ts
export interface AboutTrack {
  slug: string;
  title: string;
  body: string;
}

export const aboutTracks: AboutTrack[] = [
  {
    slug: "where-im-from",
    title: "Where I'm From",
    body: "[MOCK: A first-person paragraph about hometown and background. Replace with Tyler's real story.]",
  },
  {
    slug: "why-cs",
    title: "Why CS",
    body: "[MOCK: A first-person paragraph about what drew Tyler to computer science. Replace with the real story.]",
  },
  {
    slug: "when-im-not-coding",
    title: "When I'm Not Coding",
    body: "[MOCK: A first-person paragraph about hobbies and interests outside of code. Replace with the real story.]",
  },
];
```

- [ ] **Step 4: Create `content/projects.ts`**

```ts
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
```

- [ ] **Step 5: Create `content/experience.ts`**

```ts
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
```

- [ ] **Step 6: Create `content/skills.ts`**

```ts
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
```

- [ ] **Step 7: Create `content/travel.ts`**

```ts
export interface TravelEntry {
  slug: string;
  place: string;
  dateRange: string;
  coordinates?: [number, number];
  coverPhoto: string;
  story: string;
  photos?: string[];
}

export const travelEntries: TravelEntry[] = [
  {
    slug: "mock-kyoto",
    place: "[MOCK: Kyoto, Japan]",
    dateRange: "[MOCK: March 2025]",
    coordinates: [35.0116, 135.7681],
    coverPhoto: "",
    story: "[MOCK: A short first-person story about this trip. Replace with Tyler's real writing and photos.]",
  },
  {
    slug: "mock-lisbon",
    place: "[MOCK: Lisbon, Portugal]",
    dateRange: "[MOCK: August 2024]",
    coordinates: [38.7223, -9.1393],
    coverPhoto: "",
    story: "[MOCK: A short first-person story about this trip. Replace with Tyler's real writing and photos.]",
  },
  {
    slug: "mock-banff",
    place: "[MOCK: Banff, Canada]",
    dateRange: "[MOCK: July 2024]",
    coordinates: [51.1784, -115.5708],
    coverPhoto: "",
    story: "[MOCK: A short first-person story about this trip. Replace with Tyler's real writing and photos.]",
  },
];
```

- [ ] **Step 8: Create `content/playlists.ts`**

```ts
export interface PlaylistMeta {
  slug: "about" | "projects" | "experience" | "skills" | "travel";
  title: string;
  description: string;
  coverImage: string;
  size: "lg" | "md";
}

export const PLAYLISTS: PlaylistMeta[] = [
  { slug: "about", title: "About Me", description: "The short version of who I am.", coverImage: "", size: "md" },
  { slug: "projects", title: "Projects", description: "Things I've built.", coverImage: "", size: "md" },
  { slug: "experience", title: "Experience", description: "Where I've worked.", coverImage: "", size: "md" },
  { slug: "skills", title: "Skills", description: "What I work with.", coverImage: "", size: "md" },
  { slug: "travel", title: "On the Road", description: "Places I've been.", coverImage: "", size: "lg" },
];
```

- [ ] **Step 9: Run test to verify it passes**

Run: `npx vitest run content/content.test.ts`
Expected: PASS (6 tests).

- [ ] **Step 10: Commit**

```bash
git add content/
git commit -m "feat: add typed content data with mock placeholder content"
```

---

### Task 3: `lib/geo.ts` — map projection helper

**Files:**
- Create: `lib/geo.ts`
- Test: `lib/geo.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `projectToXY(lat: number, lon: number, width: number, height: number): { x: number; y: number }` — used by `components/travel/TravelMap.tsx` in Task 12.

- [ ] **Step 1: Write the failing test**

`lib/geo.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { projectToXY } from "./geo";

describe("projectToXY", () => {
  it("maps lat 0, lon 0 to the center of the map", () => {
    expect(projectToXY(0, 0, 800, 400)).toEqual({ x: 400, y: 200 });
  });

  it("maps the top-left corner (90, -180)", () => {
    expect(projectToXY(90, -180, 800, 400)).toEqual({ x: 0, y: 0 });
  });

  it("maps the bottom-right corner (-90, 180)", () => {
    expect(projectToXY(-90, 180, 800, 400)).toEqual({ x: 800, y: 400 });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run lib/geo.test.ts`
Expected: FAIL — `./geo` doesn't exist.

- [ ] **Step 3: Write minimal implementation**

`lib/geo.ts`:

```ts
/** Simple equirectangular projection — good enough for a static "visited places" map, not for real navigation. */
export function projectToXY(
  lat: number,
  lon: number,
  width: number,
  height: number
): { x: number; y: number } {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/geo.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/geo.ts lib/geo.test.ts
git commit -m "feat: add equirectangular projection helper for travel map"
```

---

### Task 4: `lib/content-helpers.ts` — selectors and sorting

**Files:**
- Create: `lib/content-helpers.ts`
- Test: `lib/content-helpers.test.ts`

**Interfaces:**
- Consumes: `Project`, `ExperienceEntry`, `SkillEntry`, `PlaylistMeta` types and the `aboutTracks`, `projects`, `experienceEntries`, `skills`, `travelEntries`, `PLAYLISTS` arrays from Task 2's `content/*.ts` files.
- Produces:
  - `sortedProjects(items: Project[]): Project[]`
  - `getLatestProject(items: Project[]): Project`
  - `groupSkillsByCategory(items: SkillEntry[]): Record<string, SkillEntry[]>`
  - `interface TopTrackItem { title: string; subtitle: string; href: string; coverImage: string }`
  - `getTopTracks(projectItems: Project[], experienceItems: ExperienceEntry[]): TopTrackItem[]`
  - `getTrackCount(slug: PlaylistMeta["slug"]): number`
  - `getTopItemsForPlaylist(slug: PlaylistMeta["slug"]): { title: string; href: string }[]`
  - `slugify(value: string): string`

  All consumed by `Sidebar` (Task 7), `app/page.tsx` (Task 10), and `app/playlist/[slug]/page.tsx` (Task 11).

- [ ] **Step 1: Write the failing tests**

`lib/content-helpers.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
  sortedProjects,
  getLatestProject,
  groupSkillsByCategory,
  getTrackCount,
  getTopItemsForPlaylist,
  getTopTracks,
  slugify,
} from "./content-helpers";
import { projects } from "@/content/projects";
import { experienceEntries } from "@/content/experience";
import { skills } from "@/content/skills";

describe("sortedProjects", () => {
  it("puts every featured project before every non-featured project", () => {
    const result = sortedProjects(projects);
    const firstNonFeaturedIndex = result.findIndex((p) => !p.featured);
    const lastFeaturedIndex = result.map((p) => p.featured).lastIndexOf(true);
    expect(firstNonFeaturedIndex === -1 || lastFeaturedIndex < firstNonFeaturedIndex).toBe(true);
  });
});

describe("getLatestProject", () => {
  it("returns the project with the most recent sortDate", () => {
    const latest = getLatestProject(projects);
    const maxSortDate = projects.reduce((max, p) => (p.sortDate > max ? p.sortDate : max), "");
    expect(latest.sortDate).toBe(maxSortDate);
  });
});

describe("groupSkillsByCategory", () => {
  it("groups every skill under its own category key", () => {
    const grouped = groupSkillsByCategory(skills);
    expect(grouped.language?.every((s) => s.category === "language")).toBe(true);
    expect(grouped.framework?.every((s) => s.category === "framework")).toBe(true);
  });
});

describe("getTrackCount", () => {
  it("returns the number of projects for the projects playlist", () => {
    expect(getTrackCount("projects")).toBe(projects.length);
  });
});

describe("getTopItemsForPlaylist", () => {
  it("returns at most 3 items", () => {
    expect(getTopItemsForPlaylist("experience").length).toBeLessThanOrEqual(3);
  });
});

describe("getTopTracks", () => {
  it("returns between 1 and 6 items mixing projects and experience", () => {
    const items = getTopTracks(projects, experienceEntries);
    expect(items.length).toBeGreaterThan(0);
    expect(items.length).toBeLessThanOrEqual(6);
  });
});

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("Next.js")).toBe("next-js");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run lib/content-helpers.test.ts`
Expected: FAIL — `./content-helpers` doesn't exist.

- [ ] **Step 3: Write the implementation**

`lib/content-helpers.ts`:

```ts
import { aboutTracks } from "@/content/about";
import { projects, type Project } from "@/content/projects";
import { experienceEntries, type ExperienceEntry } from "@/content/experience";
import { skills, type SkillEntry } from "@/content/skills";
import { travelEntries } from "@/content/travel";
import type { PlaylistMeta } from "@/content/playlists";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function sortedProjects(items: Project[]): Project[] {
  return [...items].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
    return b.sortDate.localeCompare(a.sortDate);
  });
}

export function getLatestProject(items: Project[]): Project {
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate))[0];
}

export function groupSkillsByCategory(items: SkillEntry[]): Record<string, SkillEntry[]> {
  return items.reduce<Record<string, SkillEntry[]>>((acc, skill) => {
    acc[skill.category] = [...(acc[skill.category] ?? []), skill];
    return acc;
  }, {});
}

export interface TopTrackItem {
  title: string;
  subtitle: string;
  href: string;
  coverImage: string;
}

export function getTopTracks(
  projectItems: Project[],
  experienceItems: ExperienceEntry[]
): TopTrackItem[] {
  const projectTracks: TopTrackItem[] = sortedProjects(projectItems)
    .filter((p) => p.featured)
    .slice(0, 4)
    .map((p) => ({
      title: p.title,
      subtitle: p.oneLiner,
      href: `/playlist/projects#${p.slug}`,
      coverImage: p.coverImage,
    }));

  const experienceTracks: TopTrackItem[] = experienceItems.slice(0, 2).map((e) => ({
    title: `${e.role} — ${e.company}`,
    subtitle: e.summary,
    href: `/playlist/experience#${e.slug}`,
    coverImage: "",
  }));

  return [...projectTracks, ...experienceTracks].slice(0, 6);
}

export function getTrackCount(slug: PlaylistMeta["slug"]): number {
  switch (slug) {
    case "about":
      return aboutTracks.length;
    case "projects":
      return projects.length;
    case "experience":
      return experienceEntries.length;
    case "skills":
      return skills.length;
    case "travel":
      return travelEntries.length;
  }
}

export function getTopItemsForPlaylist(
  slug: PlaylistMeta["slug"]
): { title: string; href: string }[] {
  switch (slug) {
    case "about":
      return aboutTracks.slice(0, 3).map((t) => ({ title: t.title, href: `/playlist/about#${t.slug}` }));
    case "projects":
      return sortedProjects(projects)
        .slice(0, 3)
        .map((p) => ({ title: p.title, href: `/playlist/projects#${p.slug}` }));
    case "experience":
      return experienceEntries
        .slice(0, 3)
        .map((e) => ({ title: `${e.role} — ${e.company}`, href: `/playlist/experience#${e.slug}` }));
    case "skills":
      return skills
        .slice(0, 3)
        .map((s) => ({ title: s.name, href: `/playlist/skills#${slugify(s.name)}` }));
    case "travel":
      return travelEntries
        .slice(0, 3)
        .map((t) => ({ title: t.place, href: `/playlist/travel#${t.slug}` }));
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/content-helpers.test.ts`
Expected: PASS (7 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/content-helpers.ts lib/content-helpers.test.ts
git commit -m "feat: add content selector and sorting helpers"
```

---

### Task 5: `PhotoPlaceholder` and `CoverImage`

**Files:**
- Create: `components/PhotoPlaceholder.tsx`
- Create: `components/CoverImage.tsx`
- Test: `components/CoverImage.test.tsx`

**Interfaces:**
- Consumes: nothing beyond React/Next `Image`.
- Produces:
  - `PhotoPlaceholder({ label?: string; className?: string })` — dashed-border `[label]` box.
  - `CoverImage({ src: string; alt: string; className?: string })` — renders `PhotoPlaceholder` when `src === ""`, otherwise a `next/image` with `fill`. Every later component that shows a cover/photo (`TrackRow`, `PlaylistCard`, `TravelFeedEntry`) renders through this component — never a raw `<img>` or a gradient div.

- [ ] **Step 1: Write the failing test**

`components/CoverImage.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CoverImage } from "./CoverImage";

describe("CoverImage", () => {
  it("renders a placeholder when src is empty", () => {
    render(<CoverImage src="" alt="Untitled" />);
    expect(screen.getByText(/photo/i)).toBeInTheDocument();
  });

  it("renders an image when src is provided", () => {
    render(<CoverImage src="/images/test.jpg" alt="A real cover" />);
    expect(screen.getByAltText("A real cover")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run components/CoverImage.test.tsx`
Expected: FAIL — `./CoverImage` doesn't exist.

- [ ] **Step 3: Write the implementation**

`components/PhotoPlaceholder.tsx`:

```tsx
export function PhotoPlaceholder({
  label = "photo",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center border-2 border-dashed border-text-muted/40 text-xs uppercase tracking-wide text-text-muted ${className}`}
    >
      [{label}]
    </div>
  );
}
```

`components/CoverImage.tsx`:

```tsx
import Image from "next/image";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function CoverImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  if (!src) {
    return <PhotoPlaceholder className={className} />;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run components/CoverImage.test.tsx`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add components/PhotoPlaceholder.tsx components/CoverImage.tsx components/CoverImage.test.tsx
git commit -m "feat: add CoverImage with dashed-placeholder fallback"
```

---

### Task 6: `TrackRow` — expandable list row

**Files:**
- Create: `components/TrackRow.tsx`
- Test: `components/TrackRow.test.tsx`

**Interfaces:**
- Consumes: `CoverImage` from Task 5.
- Produces: `TrackRow({ index: number; title: string; subtitle: string; coverImage: string; meta?: string; id?: string; children: React.ReactNode })` — renders collapsed by default, click toggles `children` visibility. Used by `app/page.tsx` (Task 10), `app/playlist/[slug]/page.tsx` (Task 11).

- [ ] **Step 1: Write the failing test**

`components/TrackRow.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TrackRow } from "./TrackRow";

describe("TrackRow", () => {
  it("hides children until clicked, then shows and hides them on toggle", () => {
    render(
      <TrackRow index={1} title="Test Track" subtitle="Subtitle" coverImage="">
        <p>Expanded detail</p>
      </TrackRow>
    );

    expect(screen.queryByText("Expanded detail")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Expanded detail")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByText("Expanded detail")).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run components/TrackRow.test.tsx`
Expected: FAIL — `./TrackRow` doesn't exist.

- [ ] **Step 3: Write the implementation**

`components/TrackRow.tsx`:

```tsx
"use client";

import { useState, type ReactNode } from "react";
import { CoverImage } from "./CoverImage";

export function TrackRow({
  index,
  title,
  subtitle,
  coverImage,
  meta,
  id,
  children,
}: {
  index: number;
  title: string;
  subtitle: string;
  coverImage: string;
  meta?: string;
  id?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div id={id} className="border-b border-text-muted/10">
      <button
        type="button"
        aria-expanded={open}
        className="flex w-full items-center gap-4 py-3 text-left"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="w-6 text-sm text-text-muted">{index}</span>
        <CoverImage src={coverImage} alt={title} className="h-12 w-12 shrink-0 rounded" />
        <span className="flex-1">
          <span className="block font-medium text-text-primary">{title}</span>
          {subtitle && <span className="block text-sm text-text-muted">{subtitle}</span>}
        </span>
        {meta && <span className="text-sm text-text-muted">{meta}</span>}
      </button>
      {open && <div className="pb-4 pl-10">{children}</div>}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run components/TrackRow.test.tsx`
Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/TrackRow.tsx components/TrackRow.test.tsx
git commit -m "feat: add expandable TrackRow component"
```

---

### Task 7: `Sidebar` — persistent left rail with accordion

**Files:**
- Create: `components/Sidebar.tsx`
- Test: `components/Sidebar.test.tsx`

**Interfaces:**
- Consumes: `PLAYLISTS` from `@/content/playlists` (Task 2), `getTopItemsForPlaylist` from `@/lib/content-helpers` (Task 4).
- Produces: `Sidebar()` — no props. Rendered once in `app/layout.tsx` (Task 9).

- [ ] **Step 1: Write the failing test**

`components/Sidebar.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { Sidebar } from "./Sidebar";

describe("Sidebar", () => {
  it("expands one playlist's top items and collapses the previous one", () => {
    render(<Sidebar />);

    const projectsToggle = screen.getByRole("button", { name: /expand projects/i });
    fireEvent.click(projectsToggle);
    expect(screen.getByText("[MOCK: Project One]")).toBeInTheDocument();

    const experienceToggle = screen.getByRole("button", { name: /expand experience/i });
    fireEvent.click(experienceToggle);

    expect(screen.queryByText("[MOCK: Project One]")).not.toBeInTheDocument();
    expect(screen.getByText(/\[MOCK: Software Engineering Intern\]/)).toBeInTheDocument();
  });

  it("shows the open-to-work status pill", () => {
    render(<Sidebar />);
    expect(screen.getByText(/open to work/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run components/Sidebar.test.tsx`
Expected: FAIL — `./Sidebar` doesn't exist.

- [ ] **Step 3: Write the implementation**

`components/Sidebar.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { PLAYLISTS } from "@/content/playlists";
import { getTopItemsForPlaylist } from "@/lib/content-helpers";

export function Sidebar() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <aside className="flex w-64 shrink-0 flex-col gap-6 border-r border-text-muted/20 bg-bg-elevated p-6">
      <Link href="/" className="text-lg font-semibold text-text-primary">
        Tyler Quach
      </Link>

      <Link href="/" className="text-sm text-text-muted hover:text-text-primary">
        Home
      </Link>

      <nav>
        <p className="mb-2 text-xs uppercase tracking-wide text-text-muted">Playlists</p>
        <ul className="space-y-1">
          {PLAYLISTS.map((playlist) => {
            const isOpen = expandedSlug === playlist.slug;
            const items = getTopItemsForPlaylist(playlist.slug);

            return (
              <li key={playlist.slug}>
                <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-bg">
                  <Link href={`/playlist/${playlist.slug}`} className="text-text-primary">
                    {playlist.title}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Collapse" : "Expand"} ${playlist.title}`}
                    className="px-2 text-text-muted hover:text-text-primary"
                    onClick={() => setExpandedSlug(isOpen ? null : playlist.slug)}
                  >
                    {isOpen ? "-" : "+"}
                  </button>
                </div>
                {isOpen && (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-text-muted/20 pl-3">
                    {items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="block truncate text-sm text-text-muted hover:text-text-primary">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-bg px-3 py-1 text-xs text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Open to work
        </span>
      </div>
    </aside>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run components/Sidebar.test.tsx`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add components/Sidebar.tsx components/Sidebar.test.tsx
git commit -m "feat: add Sidebar with single-open accordion"
```

---

### Task 8: `Hero` and `PlaylistCard`

**Files:**
- Create: `components/Hero.tsx`
- Create: `components/PlaylistCard.tsx`
- Test: `components/Hero.test.tsx`
- Test: `components/PlaylistCard.test.tsx`

**Interfaces:**
- Consumes: `CoverImage` from Task 5 (`PlaylistCard` only — `Hero` uses a plain `<img>`/placeholder inline since its overlay/gradient treatment is unique to the hero banner).
- Produces:
  - `Hero({ name: string; tagline: string; imageSrc: string })` — used in `app/page.tsx` (Task 10).
  - `PlaylistCard({ slug: string; title: string; coverImage: string; trackCount: number; size?: "lg" | "md" })` — used in `app/page.tsx` (Task 10).

- [ ] **Step 1: Write the failing tests**

`components/Hero.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the name and tagline", () => {
    render(<Hero name="Tyler Quach" tagline="Building things that work." imageSrc="" />);
    expect(screen.getByRole("heading", { name: "Tyler Quach" })).toBeInTheDocument();
    expect(screen.getByText("Building things that work.")).toBeInTheDocument();
  });
});
```

`components/PlaylistCard.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PlaylistCard } from "./PlaylistCard";

describe("PlaylistCard", () => {
  it("links to the playlist route and shows the track count", () => {
    render(<PlaylistCard slug="projects" title="Projects" coverImage="" trackCount={3} />);
    const link = screen.getByRole("link", { name: /projects/i });
    expect(link).toHaveAttribute("href", "/playlist/projects");
    expect(screen.getByText("3 tracks")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run components/Hero.test.tsx components/PlaylistCard.test.tsx`
Expected: FAIL — neither component exists yet.

- [ ] **Step 3: Write the implementation**

`components/Hero.tsx`:

```tsx
export function Hero({
  name,
  tagline,
  imageSrc,
}: {
  name: string;
  tagline: string;
  imageSrc: string;
}) {
  return (
    <section className="relative h-[420px] w-full overflow-hidden rounded-2xl">
      {imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center border-2 border-dashed border-text-muted/40 text-text-muted">
          [photo]
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <div className="absolute bottom-6 left-6 flex items-center gap-4">
        <button
          type="button"
          aria-label="Play"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-bg shadow-lg transition hover:bg-accent-hover"
        >
          &#9654;
        </button>
        <div>
          <h1 className="text-5xl font-semibold text-text-primary">{name}</h1>
          <p className="text-text-muted">{tagline}</p>
        </div>
      </div>
    </section>
  );
}
```

`components/PlaylistCard.tsx`:

```tsx
import Link from "next/link";
import { CoverImage } from "./CoverImage";

export function PlaylistCard({
  slug,
  title,
  coverImage,
  trackCount,
  size = "md",
}: {
  slug: string;
  title: string;
  coverImage: string;
  trackCount: number;
  size?: "lg" | "md";
}) {
  return (
    <Link href={`/playlist/${slug}`} className={`group block ${size === "lg" ? "col-span-2 row-span-2" : ""}`}>
      <CoverImage
        src={coverImage}
        alt={title}
        className={`w-full rounded-xl transition group-hover:scale-[1.02] ${
          size === "lg" ? "aspect-[4/3]" : "aspect-square"
        }`}
      />
      <h3 className="mt-2 font-medium text-text-primary">{title}</h3>
      <p className="text-sm text-text-muted">{trackCount} tracks</p>
    </Link>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run components/Hero.test.tsx components/PlaylistCard.test.tsx`
Expected: PASS (2 tests total).

- [ ] **Step 5: Commit**

```bash
git add components/Hero.tsx components/PlaylistCard.tsx components/Hero.test.tsx components/PlaylistCard.test.tsx
git commit -m "feat: add Hero and PlaylistCard components"
```

---

### Task 9: Root layout — Sidebar, PlayerBar, fonts

**Files:**
- Create: `components/PlayerBar.tsx`
- Modify: `app/layout.tsx` (replace Task 1 stub)

**Interfaces:**
- Consumes: `Sidebar` (Task 7).
- Produces: the app shell every route renders inside — `<main>` is where page content (Tasks 10–12) lands. No unit test (static composition + fonts) — verified in Task 13's build/browser pass.

- [ ] **Step 1: Create `components/PlayerBar.tsx` (static v1 chrome)**

```tsx
export function PlayerBar() {
  return (
    <footer className="sticky bottom-0 flex items-center justify-between border-t border-text-muted/20 bg-bg-elevated px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded border-2 border-dashed border-text-muted/40" />
        <div>
          <p className="text-sm font-medium text-text-primary">Nothing queued</p>
          <p className="text-xs text-text-muted">Pick a track from any playlist</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-text-muted">
        <button type="button" aria-label="Previous" disabled className="opacity-40">
          &#9198;
        </button>
        <button
          type="button"
          aria-label="Play"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg"
        >
          &#9654;
        </button>
        <button type="button" aria-label="Next" disabled className="opacity-40">
          &#9197;
        </button>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { PlayerBar } from "@/components/PlayerBar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Tyler Quach",
  description: "Tyler Quach's portfolio, presented as a music profile.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-screen bg-bg font-sans text-text-primary">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col">
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
          <PlayerBar />
        </div>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify the toolchain still builds**

Run: `npm run typecheck && npm run build`
Expected: both succeed (the home page is still the Task 1 stub, now rendered inside the new shell).

- [ ] **Step 4: Commit**

```bash
git add components/PlayerBar.tsx app/layout.tsx
git commit -m "feat: assemble root layout with Sidebar and static PlayerBar"
```

---

### Task 10: Home page

**Files:**
- Modify: `app/page.tsx` (replace Task 1 stub)

**Interfaces:**
- Consumes: `Hero` (Task 8), `PlaylistCard` (Task 8), `TrackRow` (Task 6), `getLatestProject`/`getTopTracks`/`getTrackCount` (Task 4), `PLAYLISTS` (Task 2), `projects`/`experienceEntries` (Task 2).
- Produces: the `/` route. No unit test — verified in Task 13.

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
import { Hero } from "@/components/Hero";
import { PlaylistCard } from "@/components/PlaylistCard";
import { TrackRow } from "@/components/TrackRow";
import { projects } from "@/content/projects";
import { experienceEntries } from "@/content/experience";
import { PLAYLISTS } from "@/content/playlists";
import { getLatestProject, getTopTracks, getTrackCount } from "@/lib/content-helpers";

export default function Home() {
  const latest = getLatestProject(projects);
  const topTracks = getTopTracks(projects, experienceEntries);

  return (
    <div className="space-y-12">
      <Hero
        name="Tyler Quach"
        tagline="[MOCK: one-line tagline, e.g. 'CS student building things that work.']"
        imageSrc=""
      />

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Latest Release</h2>
        <a
          href={`/playlist/projects#${latest.slug}`}
          className="block max-w-md rounded-xl border border-text-muted/20 bg-bg-elevated p-4 transition hover:border-accent"
        >
          <p className="text-sm text-text-muted">{latest.dateRange}</p>
          <p className="text-xl font-medium text-text-primary">{latest.title}</p>
          <p className="text-text-muted">{latest.oneLiner}</p>
        </a>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Top Tracks</h2>
        <div>
          {topTracks.map((track, i) => (
            <TrackRow key={track.href} index={i + 1} title={track.title} subtitle={track.subtitle} coverImage={track.coverImage}>
              <a href={track.href} className="text-sm text-accent">
                Go to full entry
              </a>
            </TrackRow>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Playlists</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {PLAYLISTS.map((playlist) => (
            <PlaylistCard
              key={playlist.slug}
              slug={playlist.slug}
              title={playlist.title}
              coverImage={playlist.coverImage}
              trackCount={getTrackCount(playlist.slug)}
              size={playlist.size}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Verify the toolchain still builds**

Run: `npm run typecheck && npm run build`
Expected: both succeed.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: build home page with hero, latest release, top tracks, playlists shelf"
```

---

### Task 11: `/playlist/[slug]` — About, Projects, Experience, Skills

**Files:**
- Create: `app/playlist/[slug]/page.tsx`

**Interfaces:**
- Consumes: `TrackRow` (Task 6), `sortedProjects`/`groupSkillsByCategory`/`slugify` (Task 4), `PLAYLISTS` (Task 2), and the `aboutTracks`/`projects`/`experienceEntries`/`skills` content arrays (Task 2).
- Produces: the four non-Travel playlist routes. `notFound()` for any slug outside `about | projects | experience | skills` (Travel is handled separately by Task 12's static route, which Next resolves before this dynamic segment for the exact path `/playlist/travel`). No unit test — verified in Task 13.

- [ ] **Step 1: Create `app/playlist/[slug]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import { PLAYLISTS } from "@/content/playlists";
import { aboutTracks } from "@/content/about";
import { projects } from "@/content/projects";
import { experienceEntries } from "@/content/experience";
import { skills } from "@/content/skills";
import { TrackRow } from "@/components/TrackRow";
import { groupSkillsByCategory, sortedProjects, slugify } from "@/lib/content-helpers";

const KNOWN_SLUGS = ["about", "projects", "experience", "skills"] as const;
type KnownSlug = (typeof KNOWN_SLUGS)[number];

function isKnownSlug(slug: string): slug is KnownSlug {
  return (KNOWN_SLUGS as readonly string[]).includes(slug);
}

export default function PlaylistPage({ params }: { params: { slug: string } }) {
  if (!isKnownSlug(params.slug)) {
    notFound();
  }

  const meta = PLAYLISTS.find((p) => p.slug === params.slug)!;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm uppercase tracking-wide text-text-muted">Playlist</p>
        <h1 className="text-4xl text-text-primary">{meta.title}</h1>
        <p className="text-text-muted">{meta.description}</p>
      </header>

      <div>
        {params.slug === "about" &&
          aboutTracks.map((track, i) => (
            <TrackRow key={track.slug} id={track.slug} index={i + 1} title={track.title} subtitle="" coverImage="">
              <p className="font-serif text-lg text-text-primary">{track.body}</p>
            </TrackRow>
          ))}

        {params.slug === "projects" &&
          sortedProjects(projects).map((project, i) => (
            <TrackRow
              key={project.slug}
              id={project.slug}
              index={i + 1}
              title={project.title}
              subtitle={project.stack.join(", ")}
              coverImage={project.coverImage}
              meta={project.dateRange}
            >
              <div className="space-y-2">
                <p>
                  <strong>Problem: </strong>
                  {project.writeup.problem}
                </p>
                <p>
                  <strong>Approach: </strong>
                  {project.writeup.approach}
                </p>
                <p>
                  <strong>Result: </strong>
                  {project.writeup.result}
                </p>
              </div>
            </TrackRow>
          ))}

        {params.slug === "experience" &&
          experienceEntries.map((entry, i) => (
            <TrackRow
              key={entry.slug}
              id={entry.slug}
              index={i + 1}
              title={`${entry.role} — ${entry.company}`}
              subtitle={entry.location ?? ""}
              coverImage=""
              meta={entry.dateRange}
            >
              <p>{entry.summary}</p>
              <ul className="mt-2 list-disc pl-5">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </TrackRow>
          ))}

        {params.slug === "skills" &&
          Object.entries(groupSkillsByCategory(skills)).map(([category, items]) => (
            <div key={category} className="mb-6">
              <h2 className="mb-2 text-sm uppercase tracking-wide text-text-muted">{category}</h2>
              {items.map((skill, i) => (
                <TrackRow key={skill.name} id={slugify(skill.name)} index={i + 1} title={skill.name} subtitle={category} coverImage="">
                  {skill.proficiency ? (
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-2 w-2 rounded-full ${idx < skill.proficiency! ? "bg-accent" : "bg-text-muted/30"}`}
                        />
                      ))}
                    </div>
                  ) : null}
                </TrackRow>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify the toolchain still builds**

Run: `npm run typecheck && npm run build`
Expected: both succeed.

- [ ] **Step 3: Commit**

```bash
git add "app/playlist/[slug]/page.tsx"
git commit -m "feat: add generic playlist page for about, projects, experience, skills"
```

---

### Task 12: Travel Log ("On the Road")

**Files:**
- Create: `components/travel/TravelMap.tsx`
- Create: `components/travel/TravelFeedEntry.tsx`
- Create: `app/playlist/travel/page.tsx`

**Interfaces:**
- Consumes: `projectToXY` (Task 3), `CoverImage` (Task 5), `TravelEntry` type and `travelEntries` array (Task 2).
- Produces: the `/playlist/travel` route, resolved by Next.js in preference to the dynamic `[slug]` segment from Task 11 for this exact path. No unit test (SVG rendering + feed layout) — verified in Task 13.

- [ ] **Step 1: Create `components/travel/TravelMap.tsx`**

```tsx
import { projectToXY } from "@/lib/geo";
import type { TravelEntry } from "@/content/travel";

const MAP_WIDTH = 800;
const MAP_HEIGHT = 400;

export function TravelMap({ entries }: { entries: TravelEntry[] }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label="Map of visited places"
      className="w-full rounded-xl border border-text-muted/20 bg-bg-elevated"
    >
      {entries
        .filter((entry) => entry.coordinates)
        .map((entry) => {
          const [lat, lon] = entry.coordinates!;
          const { x, y } = projectToXY(lat, lon, MAP_WIDTH, MAP_HEIGHT);
          return (
            <g key={entry.slug}>
              <circle cx={x} cy={y} r={6} fill="var(--accent)" />
              <text x={x + 10} y={y + 4} fontSize={12} fill="var(--text-primary)">
                {entry.place}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
```

- [ ] **Step 2: Create `components/travel/TravelFeedEntry.tsx`**

```tsx
"use client";

import { useState } from "react";
import { CoverImage } from "@/components/CoverImage";
import type { TravelEntry } from "@/content/travel";

export function TravelFeedEntry({ entry, size }: { entry: TravelEntry; size: "lg" | "sm" }) {
  const [open, setOpen] = useState(false);
  const isLong = entry.story.length > 140;

  return (
    <article id={entry.slug} className={size === "lg" ? "sm:col-span-2" : ""}>
      <CoverImage
        src={entry.coverPhoto}
        alt={entry.place}
        className={size === "lg" ? "aspect-[16/9] w-full rounded-xl" : "aspect-[4/3] w-full rounded-xl"}
      />
      <h3 className="mt-3 font-serif text-xl text-text-primary">{entry.place}</h3>
      <p className="text-sm text-text-muted">{entry.dateRange}</p>
      <p className="mt-2 text-text-primary">{open || !isLong ? entry.story : `${entry.story.slice(0, 140)}...`}</p>
      {isLong && (
        <button type="button" className="mt-1 text-sm text-accent" onClick={() => setOpen((prev) => !prev)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}
```

- [ ] **Step 3: Create `app/playlist/travel/page.tsx`**

```tsx
import { travelEntries } from "@/content/travel";
import { TravelMap } from "@/components/travel/TravelMap";
import { TravelFeedEntry } from "@/components/travel/TravelFeedEntry";

export default function TravelPlaylistPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm uppercase tracking-wide text-text-muted">Playlist</p>
        <h1 className="font-serif text-4xl text-text-primary">On the Road</h1>
      </header>

      <TravelMap entries={travelEntries} />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {travelEntries.map((entry, i) => (
          <TravelFeedEntry key={entry.slug} entry={entry} size={i % 3 === 0 ? "lg" : "sm"} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Verify the toolchain still builds**

Run: `npm run typecheck && npm run build`
Expected: both succeed; build output lists `/playlist/travel` as a distinct route from `/playlist/[slug]`.

- [ ] **Step 5: Commit**

```bash
git add components/travel app/playlist/travel
git commit -m "feat: add Travel Log playlist with map and asymmetric feed"
```

---

### Task 13: Full verification pass

**Files:** none created — verification only.

**Interfaces:** N/A.

- [ ] **Step 1: Run the full automated check suite**

Run: `npm run typecheck && npm test && npm run build`
Expected: typecheck clean, all Vitest suites pass (Tasks 2–8's tests), production build succeeds and lists these routes: `/`, `/playlist/[slug]`, `/playlist/travel`.

- [ ] **Step 2: Start the dev server and open it in the browser**

Run (in the background): `npm run dev`
Then open `http://localhost:3000` in the browser tool.

- [ ] **Step 3: Walk every route and confirm the spec's behaviors**

For each of `/`, `/playlist/about`, `/playlist/projects`, `/playlist/experience`, `/playlist/skills`, `/playlist/travel`:
- Navigate to the route.
- Confirm no console errors (check via the browser tool's console reader).
- On `/`: confirm the Hero renders with the play button, name, and tagline over a dashed `[photo]` placeholder; confirm Latest Release shows the mock project with the most recent `sortDate` ("[MOCK: Project One]"); confirm Top Tracks lists numbered rows that expand on click; confirm the Playlists shelf shows all 5 cards with the Travel Log card visibly larger than the others.
- On each `/playlist/*` route: click a `TrackRow` to confirm it expands with the write-up/summary/story content and collapses again on a second click.
- On `/playlist/travel`: confirm the SVG map renders 3 pins with labels, and the feed below alternates a larger entry (index 0) with two smaller ones, not a uniform grid.
- In the Sidebar: click the "Projects" chevron and confirm 3 sub-rows appear; click the "Experience" chevron and confirm Projects' sub-rows disappear while Experience's appear (single-open accordion); click the "Projects" label itself (not the chevron) and confirm it navigates to `/playlist/projects`.
- Confirm the "Open to work" pill is visible at the bottom of the sidebar on every route.

- [ ] **Step 4: Fix any issues found during the walkthrough**

If any check in Step 3 fails, fix the relevant file, re-run `npm run typecheck && npm test`, and re-check the specific route in the browser before moving on.

- [ ] **Step 5: Stop the dev server and commit any fixes**

```bash
git add -A
git commit -m "fix: address issues found during full-site browser verification"
```

If Step 3 found no issues, skip this commit — there is nothing to record.
