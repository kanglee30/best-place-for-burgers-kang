import { describe, expect, it } from "vitest";
import { menuHref, readMenuFilters } from "./routes";

describe("menuHref", () => {
  it("links to the plain menu without filters", () => {
    expect(menuHref()).toBe("/");
    expect(menuHref({ search: "", protein: undefined })).toBe("/");
  });

  it("puts every filter in the query", () => {
    expect(
      menuHref({ search: "cheese", protein: "beef", caloriesUnder: 800 }),
    ).toBe("/?search=cheese&protein=beef&caloriesUnder=800");
  });

  it("reads back as the same filters", () => {
    const filters = {
      search: "bacon & egg",
      protein: "chicken",
      caloriesUnder: 800,
    } as const;
    const query = menuHref(filters).replace("/?", "");

    expect(readMenuFilters(new URLSearchParams(query))).toEqual(filters);
  });
});

describe("readMenuFilters", () => {
  it("reads every filter from the URL", () => {
    const params = new URLSearchParams(
      "search=cheese&protein=beef&caloriesUnder=800",
    );
    expect(readMenuFilters(params)).toEqual({
      search: "cheese",
      protein: "beef",
      caloriesUnder: 800,
    });
  });

  it("ignores values that aren't valid", () => {
    const params = new URLSearchParams("protein=tofu&caloriesUnder=lots");
    expect(readMenuFilters(params)).toEqual({ search: "" });
  });
});
