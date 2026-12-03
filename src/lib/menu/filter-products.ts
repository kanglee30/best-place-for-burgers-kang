import type { Protein } from "./menu-info";
import type { Product } from "./products";

/** menu filters, each one is also a URL query param */
export type MenuFilters = {
  search?: string;
  protein?: Protein;
  caloriesUnder?: number;
};

/** Under 800 Cal filter. */
export const CALORIE_LIMIT = 800;

/* search: case-insensitive, name or description */
export function filterProducts(products: Product[], filters: MenuFilters) {
  const { protein, caloriesUnder } = filters;
  const term = filters.search?.trim().toLowerCase();

  return products.filter((product) => {
    if (protein && product.protein !== protein) return false;
    if (caloriesUnder && product.calorie >= caloriesUnder) return false;
    if (!term) return true;

    return (
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  });
}
