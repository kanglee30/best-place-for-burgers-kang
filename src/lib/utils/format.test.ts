import { describe, expect, it } from "vitest";
import { formatPrice, pluralize } from "./format";

describe("formatPrice", () => {
  it("turns cents into dollars", () => {
    expect(formatPrice(73)).toBe("$0.73"); // 73 episodes
    expect(formatPrice(0)).toBe("$0.00");
    expect(formatPrice(800000)).toBe("$8,000.00"); // 8,000 Unsullied
  });
});

describe("pluralize", () => {
  it("only uses the singular for exactly one", () => {
    expect(pluralize(1, "dragon")).toBe("1 dragon");
    expect(pluralize(0, "dragon")).toBe("0 dragons");
    expect(pluralize(3, "dragon")).toBe("3 dragons");
  });

  it("uses your plural when adding an s won't do", () => {
    expect(pluralize(6, "direwolf", "direwolves")).toBe("6 direwolves");
  });
});
