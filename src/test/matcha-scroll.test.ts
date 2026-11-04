import { describe, expect, it } from "vitest";
import { matchaFrameTime } from "../components/site/matcha-scroll";

describe("uploaded matcha film scroll mapping", () => {
  it("begins on the empty-glass first frame", () => {
    expect(matchaFrameTime(0, 10)).toBe(0);
    expect(matchaFrameTime(-1, 10)).toBe(0);
  });
  it("advances and reverses to the corresponding frame", () => {
    expect(matchaFrameTime(0.425, 10)).toBeCloseTo((10 - 1 / 24) / 2);
    expect(matchaFrameTime(0.2, 10)).toBeLessThan(matchaFrameTime(0.7, 10));
    expect(matchaFrameTime(0.425, 10)).toBe(matchaFrameTime(0.425, 10));
  });
  it("holds the last displayable frame at the bottom", () => {
    expect(matchaFrameTime(1, 10)).toBeCloseTo(10 - 1 / 24);
    expect(matchaFrameTime(0.85, 10)).toBe(matchaFrameTime(1, 10));
  });
  it("never seeks before metadata is available", () => {
    expect(matchaFrameTime(0.5, NaN)).toBe(0);
    expect(matchaFrameTime(0.5, 0)).toBe(0);
  });
});