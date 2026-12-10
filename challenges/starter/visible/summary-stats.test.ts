import { expect, it } from "vitest";
import { describe as describeColumn, percentile } from "../../../src/stats";

it("describes a number column", () => {
  expect(describeColumn(["4", "1", null, "3", "2", "2"])).toEqual({
    kind: "number",
    count: 5,
    missing: 1,
    mean: 2.4,
    median: 2,
    mode: 2,
    min: 1,
    max: 4,
    p25: 2,
    p75: 3,
    p90: 3.6,
  });
});

it("describes a text column", () => {
  expect(describeColumn(["pear", "fig", "", "pear", "apple"])).toEqual({
    kind: "text",
    count: 4,
    missing: 1,
    mode: "pear",
    min: "apple",
    max: "pear",
  });
});

it("percentile interpolates between the two nearest values", () => {
  expect(percentile([10, 40, 20, 30], 25)).toBe(17.5);
});
