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
