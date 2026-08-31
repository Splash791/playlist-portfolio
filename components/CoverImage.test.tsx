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
