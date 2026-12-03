import { cacheLife } from "next/cache";

// Field names match the API response, hence `calorie` rather than `calories`.
export type Product = {
  id: string;
  name: string;
  /** Price in cents */
  price: number;
  image: string;
  description: string;
  calorie: number;
  slug: string;
};

// const MENU_URL =
//   process.env.MENU_API_URL ??
//   "https://mcd-burger-api.github.io/data/products.json";

/**
 * static api - cache
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("max");

  const res = await fetch(
    "https://mcd-burger-api.github.io/data/products.json",
  );
  if (!res.ok) {
    throw new Error(`Menu request failed with status ${res.status}`);
  }

  const data: { products: Product[] } = await res.json();
  return data.products;
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}
