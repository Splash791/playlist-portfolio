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
