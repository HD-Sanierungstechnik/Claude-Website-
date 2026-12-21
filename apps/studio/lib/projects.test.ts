import { describe, expect, it } from "vitest";
import { getProject, listProjects } from "./projects";

describe("projects", () => {
  it("returns undefined for unknown ids", () => {
    expect(getProject("unbekannt")).toBeUndefined();
  });
  it("lists projects newest first", () => {
    const dates = listProjects().map((p) => p.updatedAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });
  it("contains the pilot project", () => {
    expect(getProject("kfz-kern")?.client).toBe("Kfz-Werkstatt Thomas Kern");
  });
});
