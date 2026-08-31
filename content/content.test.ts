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
