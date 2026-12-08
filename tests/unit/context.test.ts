import { describe, expect, test } from "bun:test";
import { contextTokens } from "../../src/context";

describe("contextTokens", () => {
  test("adds up every part of a step's usage, as the host does for its context display", () => {
    expect(contextTokens({ input: 10, output: 20, reasoning: 5, cache: { read: 100_000, write: 3_000 } })).toBe(103_035);
  });

  test.each([undefined, null, "many", {}, { input: 10 }, { input: 1, output: 1, reasoning: 1, cache: { read: "x", write: 1 } }])(
    "returns undefined for usage it cannot read (%p)",
    value => {
      expect(contextTokens(value)).toBeUndefined();
    },
  );
});
