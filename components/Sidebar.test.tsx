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
