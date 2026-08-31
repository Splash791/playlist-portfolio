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
