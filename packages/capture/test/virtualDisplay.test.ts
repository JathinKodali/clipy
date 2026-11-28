import { describe, expect, it } from "vitest";
import { validateDisplaySize } from "../src/virtualDisplay.js";

describe("validateDisplaySize", () => {
  it.each([
    [320, 240],
    [7680, 4320],
  ])("accepts the %sx%s boundary", (width, height) => {
    expect(validateDisplaySize(width, height)).toEqual({ width, height });
  });

  it("rounds odd dimensions down to even dimensions", () => {
    expect(validateDisplaySize(1001, 601)).toEqual({ width: 1000, height: 600 });
  });

  it.each([
    [319, 240],
    [7681, 4320],
    [320, 239],
    [7680, 4321],
    [NaN, 240],
    [320, NaN],
    [Infinity, 240],
    [320, Infinity],
  ])("rejects %sx%s with the allowed range and received dimensions", (width, height) => {
    expect(() => validateDisplaySize(width, height)).toThrow(
      `virtual display size must be between 320x240 and 7680x4320 (got ${width}x${height})`,
    );
  });
});
