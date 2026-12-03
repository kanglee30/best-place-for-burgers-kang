import type { Product, RawProduct } from "./product";

export type Category = "burger" | "side" | "other";
export type Protein = "beef" | "chicken";

export type MenuInfo = {
  category: Category;
  protein?: Protein;
};

const MENU_INFO: Record<string, MenuInfo> = {
  // from the feed
  "burger-a": { category: "burger", protein: "beef" },
  "black-burger": { category: "burger", protein: "beef" },
  "bacon-egg": { category: "burger", protein: "beef" },
  "mushroom-burger": { category: "burger", protein: "beef" },
  "chicken-burger": { category: "burger", protein: "chicken" },
  fries: { category: "side" },

  // fake items, see fake-products.ts
  "lemon-pepper-chicken-burger": { category: "burger", protein: "chicken" },
  "tempura-onion-petals": { category: "side" },
  "kale-caesar": { category: "side" },
  "the-heavyweight": { category: "burger", protein: "beef" },
  "blue-cheese-burger": { category: "burger", protein: "beef" },
  "chicken-bites": { category: "side", protein: "chicken" },
};

const OTHER: MenuInfo = { category: "other" };

export function withMenuInfo(product: RawProduct): Product {
  return { ...product, ...(MENU_INFO[product.slug] ?? OTHER) };
}

const SECTIONS: { category: Category; title: string }[] = [
  { category: "burger", title: "Burgers" },
  { category: "side", title: "Sides" },
  { category: "other", title: "Other" },
];

/** products by menu section, skips empty */
export function groupByCategory(products: Product[]) {
  return SECTIONS.map((section) => ({
    ...section,
    products: products.filter(
      (product) => product.category === section.category,
    ),
  })).filter((section) => section.products.length > 0);
}
