import { describe, expect, it } from "vitest";
import { coverScale } from "./cover-scale";

describe("coverScale", () => {
  it("crops the sides of a wide image in a tall frame", () => {
    expect(coverScale(2, 0.5)).toEqual([0.25, 1]);
  });

  it("crops the top and bottom of a tall image in a wide frame", () => {
    expect(coverScale(0.5, 2)).toEqual([1, 0.25]);
  });

  it("shows the whole image when the shapes match", () => {
    expect(coverScale(1.6, 1.6)).toEqual([1, 1]);
  });
});
