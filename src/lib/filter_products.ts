import type { Product } from "./products";

export function filterProducts(products: Product[], query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return products;

  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term),
  );
}
