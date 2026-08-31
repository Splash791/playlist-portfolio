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
