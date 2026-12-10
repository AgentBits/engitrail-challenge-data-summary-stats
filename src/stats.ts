// Summary statistics for one column. isMissing is already built; your work is the four functions
// marked "build me". The README gives every rule, including the percentile method and tie-breaks.

/** A cell as it comes out of a CSV file: text, or nothing at all. */
export type Cell = string | null | undefined;

/** A column where every value present is a number. */
export interface NumberSummary {
  kind: "number";
  count: number; // values present
  missing: number; // values missing
  mean: number;
  median: number;
  mode: number;
  min: number;
  max: number;
  p25: number;
  p75: number;
  p90: number;
}

/** A column with at least one value present that isn't a number. */
export interface TextSummary {
  kind: "text";
  count: number;
  missing: number;
  mode: string;
  min: string;
  max: string;
}

/** A column with no values present at all. */
export interface EmptySummary {
  kind: "empty";
  count: 0;
  missing: number;
}

export type Summary = NumberSummary | TextSummary | EmptySummary;

/** True for null, undefined, an empty string or a string of only spaces. */
export function isMissing(cell: Cell): cell is null | undefined {
  return cell == null || cell.trim() === "";
}

/**
 * Build me. Reads a number from text, or returns null if the text isn't a number.
 *
 * Hints:
 * - Trim first: " 4 " is 4.
 * - Number("") is 0 and Number("1e3") is 1000, so check the shape yourself before calling
 *   Number(). A regular expression like /^[+-]?(\d+(\.\d*)?|\.\d+)$/ matches what the README allows.
 */
export function parseNumber(text: string): number | null {
  throw new Error("parseNumber isn't built yet");
}

/**
 * Build me. The p-th percentile (0 to 100) of the numbers, by linear interpolation.
 *
 * Hints:
 * - Sort a copy ([...values].sort((a, b) => a - b)): plain .sort() sorts numbers as text, and
 *   sorting in place would change the caller's array.
 * - The position is (p / 100) * (n - 1). If it falls between two places, go that fraction of the
 *   way from the lower value to the upper one.
 */
export function percentile(values: number[], p: number): number {
  throw new Error("percentile isn't built yet");
}

/**
 * Build me. The most frequent value. On a tie, the one that comes first by `before`.
 *
 * Hints:
 * - A Map from value to count does the counting.
 * - Then walk the map once, keeping the best value so far.
 */
export function mode<T>(values: T[], before: (a: T, b: T) => boolean): T {
  throw new Error("mode isn't built yet");
}

/**
 * Build me. Describes one column.
 *
 * Hints:
 * - Split the cells into missing and present with isMissing.
 * - If every present value is a number (parseNumber), it's a number column; otherwise text.
 * - Reuse percentile for the median and mode for the mode.
 */
export function describe(cells: Cell[]): Summary {
  throw new Error("describe isn't built yet");
}
