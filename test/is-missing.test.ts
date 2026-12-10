import { expect, it } from "vitest";
import { isMissing } from "../src/stats";

it("isMissing treats null, undefined, empty and blank text as missing", () => {
  for (const cell of [null, undefined, "", "   ", "\t"]) expect(isMissing(cell)).toBe(true);
  for (const cell of ["0", "x", " a ", "-"]) expect(isMissing(cell)).toBe(false);
});
