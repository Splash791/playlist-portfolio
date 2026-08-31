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
