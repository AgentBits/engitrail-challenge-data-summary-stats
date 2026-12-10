# EngiTrail data challenge: Describe a column

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A bakery chain sends its head office a CSV of every order each week. Before anyone builds a chart,
the analysts want a quick profile of each column: how many values there are, how many are missing,
and what a typical value looks like. Today they paste each column into a spreadsheet, and two
analysts got different medians for the same column last month because their tools used different
percentile methods.

Build `describe(cells)` in `src/stats.ts`. It takes one column, exactly as it comes out of a CSV
file (each cell is a string, `null` or `undefined`), and returns its summary. Three smaller
functions help it, and each is tested on its own: `parseNumber`, `percentile` and `mode`.

### What a column is

| Rule       | What it means                                                                                                                                                                                                              |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Missing    | `null`, `undefined`, `""` or text of only spaces is missing (`isMissing`, already built). Every other cell is **present**. Present values are trimmed before use.                                                          |
| Numbers    | `parseNumber` accepts an optional `+` or `-`, then digits with an optional decimal point: `3`, `-2.5`, `+7`, `.5`, `4.`. Anything else isn't a number and returns `null`: `1e3`, `1,200`, `0x10`, `Infinity`, `NaN`, `£5`. |
| Kind       | No present values: `"empty"`. Every present value is a number: `"number"`. Otherwise (even one value that isn't a number): `"text"`.                                                                                       |
| Same value | In a number column, values are compared as numbers: `1`, `1.0` and `+1` are the same value. In a text column, the trimmed text is compared exactly, so `Pear` and `pear` differ.                                           |
| Text order | Text is ordered with JavaScript's `<` on the trimmed strings (by character code), so `Banana` comes before `apple` and `10` before `9`.                                                                                    |

### What `describe` returns

| Kind       | Fields                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"number"` | `count` (present values), `missing`, `mean` (sum ÷ count, not rounded), `median` (the 50th percentile), `mode`, `min`, `max`, and the percentiles `p25`, `p75` and `p90`. |
| `"text"`   | `count`, `missing`, `mode`, `min` and `max` (first and last in text order).                                                                                               |
| `"empty"`  | `count` (always 0) and `missing`. An empty array is an empty column with `missing: 0`.                                                                                    |

`count + missing` is always the number of cells.

### Percentiles: linear interpolation

`percentile(values, p)` uses **linear interpolation**, the method behind Excel's `PERCENTILE.INC`
and NumPy's default:

1. Sort the `n` values from smallest to largest (a copy: never change the caller's array).
2. The position is `(p / 100) × (n − 1)`, counting from 0. Call its whole part `i` and its
   fractional part `f`.
3. The result is `sorted[i] + f × (sorted[i + 1] − sorted[i])` (just `sorted[i]` when `f` is 0).

So for `10, 20, 30, 40`, the 25th percentile is at position 0.75: `10 + 0.75 × 10 = 17.5`. The 0th
percentile is the smallest value, and the 100th is the largest. The median is the 50th percentile,
so for an even count it's halfway between the two middle values.

`percentile` throws `new Error("p must be between 0 and 100")` when `p` is below 0, above 100 or
not a number, and `new Error("percentile of no values")` when `values` is empty.

### Mode: the most frequent value, ties broken

`mode(values, before)` returns the value that appears most often. On a tie, it returns the tied
value that comes first by `before` (where `before(a, b)` is true when `a` comes before `b`). So in a
number column, a tie goes to the **smallest** number; in a text column, to the one **first in text
order**. It throws `new Error("mode of no values")` when `values` is empty.

## Constraints

- Change only `src/stats.ts`, and keep the names and types of its exports.
- Use plain TypeScript: no statistics package or other dependency.
- Use exactly the percentile method and tie-breaks above, so two analysts always get the same
  answer.
- Don't change the arrays you're given.

## Done means

- Missing values are counted and left out of every other statistic.
- A number column has the right count, mean, median, mode, min, max, p25, p75 and p90, by linear
  interpolation.
- One value that isn't a number makes the column text; text min, max and mode use text order.
- Ties in the mode go to the smallest number or the first text; an all-missing column is `"empty"`.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the four functions
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
