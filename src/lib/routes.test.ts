import { describe, expect, it } from "vitest";
import { menuHref, readMenuFilters } from "./routes";

// 700: the Wall is 700 feet tall

describe("menuHref", () => {
  it("links to the plain menu when no filters are set", () => {
    expect(menuHref()).toBe("/");
    expect(menuHref({ search: "", protein: undefined })).toBe("/");
  });

  it("puts every filter into the link", () => {
    expect(
      menuHref({ search: "Hot Pie", protein: "beef", caloriesUnder: 700 }),
    ).toBe("/?search=Hot+Pie&protein=beef&caloriesUnder=700");
  });

  it("gives back the same filters when you read the link", () => {
    const filters = {
      search: "bread & salt",
      protein: "chicken",
      caloriesUnder: 700,
    } as const;
    const query = menuHref(filters).replace("/?", "");

    expect(readMenuFilters(new URLSearchParams(query))).toEqual(filters);
  });
});

describe("readMenuFilters", () => {
  it("pulls every filter out of the URL", () => {
    const params = new URLSearchParams(
      "search=Winterfell&protein=beef&caloriesUnder=700",
    );
    expect(readMenuFilters(params)).toEqual({
      search: "Winterfell",
      protein: "beef",
      caloriesUnder: 700,
    });
  });

  it("ignores values it doesn't recognise", () => {
    const params = new URLSearchParams("protein=dragon&caloriesUnder=winter");
    expect(readMenuFilters(params)).toEqual({ search: "" });
  });
});
