import type { Product, RawProduct } from "./products";

export type Category = "burger" | "side" | "other";
export type Protein = "beef" | "chicken";

export type MenuInfo = {
  category: Category;
  protein?: Protein;
};

// feed items by slug, the feed has no category or protein
const MENU_INFO: Record<string, MenuInfo> = {
  "burger-a": { category: "burger", protein: "beef" },
  "black-burger": { category: "burger", protein: "beef" },
  "bacon-egg": { category: "burger", protein: "beef" },
  "mushroom-burger": { category: "burger", protein: "beef" },
  "chicken-burger": { category: "burger", protein: "chicken" },
  fries: { category: "side" },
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
