import { describe, expect, it } from "vitest";
import { isNonEmptyString, isRecord } from "./validate";

describe("isRecord", () => {
  it("says yes to plain objects", () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord({ name: "Arya Stark" })).toBe(true);
  });

  it("says no to null, arrays and single values", () => {
    for (const value of [
      null,
      undefined,
      [],
      ["Jon", "Sansa"],
      "Winterfell",
      7,
      true,
    ]) {
      expect(isRecord(value)).toBe(false);
    }
  });
});

describe("isNonEmptyString", () => {
  it("says yes to text", () => {
    expect(isNonEmptyString("Hodor")).toBe(true);
  });

  it("says no to empty text and anything that isn't text", () => {
    for (const value of ["", null, undefined, 3, { sigil: "direwolf" }]) {
      expect(isNonEmptyString(value)).toBe(false);
    }
  });
});
