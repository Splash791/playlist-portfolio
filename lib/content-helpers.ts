import { aboutTracks } from "@/content/about";
import { projects, type Project } from "@/content/projects";
import { experienceEntries, type ExperienceEntry } from "@/content/experience";
import { skills, type SkillEntry } from "@/content/skills";
import { travelEntries } from "@/content/travel";
import type { PlaylistMeta } from "@/content/playlists";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/\+/g, "p")
    .replace(/#/g, "sharp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function sortedProjects(items: Project[]): Project[] {
  return [...items].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
    return b.sortDate.localeCompare(a.sortDate);
  });
}

export function getLatestProject(items: Project[]): Project | undefined {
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
