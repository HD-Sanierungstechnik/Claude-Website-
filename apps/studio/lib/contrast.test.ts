import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { TEXT_PAIRS } from "./tokens";

describe("contrastRatio", () => {
  it("black on white is 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
  });
  it("is symmetric", () => {
    expect(contrastRatio("#b4441f", "#f4f1ea")).toBeCloseTo(contrastRatio("#f4f1ea", "#b4441f"), 5);
  });
  it.each(TEXT_PAIRS)("%s meets WCAG AA (4.5:1)", (_name, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
