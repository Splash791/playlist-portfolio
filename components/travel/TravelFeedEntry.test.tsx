import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TravelFeedEntry } from "./TravelFeedEntry";
import type { TravelEntry } from "@/content/travel";

const shortEntry: TravelEntry = {
  slug: "short-trip",
  place: "Short Trip",
  dateRange: "Jan 2025",
  coverPhoto: "",
  story: "A brief story under the threshold.",
};

const longStory =
  "A much longer first-person story about this trip that goes well past the one hundred and forty character threshold so the read-more toggle should appear and work correctly for readers.";

const longEntry: TravelEntry = {
  slug: "long-trip",
  place: "Long Trip",
  dateRange: "Feb 2025",
  coverPhoto: "",
  story: longStory,
};

describe("TravelFeedEntry", () => {
  it("does not render a Read more button for a short story", () => {
    render(<TravelFeedEntry entry={shortEntry} size="md" />);
    expect(screen.queryByRole("button", { name: /read more/i })).not.toBeInTheDocument();
    expect(screen.getByText(shortEntry.story)).toBeInTheDocument();
  });

  it("renders a Read more button for a long story and toggles truncated/full text on click", () => {
    render(<TravelFeedEntry entry={longEntry} size="md" />);

    expect(screen.getByText(`${longStory.slice(0, 140)}...`)).toBeInTheDocument();

    const toggle = screen.getByRole("button", { name: /read more/i });
    fireEvent.click(toggle);
    expect(screen.getByText(longStory)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /show less/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /show less/i }));
    expect(screen.getByText(`${longStory.slice(0, 140)}...`)).toBeInTheDocument();
  });
});
