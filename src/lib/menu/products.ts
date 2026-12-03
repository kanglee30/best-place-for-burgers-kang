import { cacheLife } from "next/cache";
import { FAKE_PRODUCTS } from "./fake-products";
import { withMenuInfo, type MenuInfo } from "./menu-info";

export type RawProduct = {
  id: string;
  name: string;
  price: number; //cent
  image: string;
  description: string;
  calorie: number;
  slug: string;
};

/** raw product + menu info (category, protein) */
export type Product = RawProduct & MenuInfo;

const MENU_URL = "https://mcd-burger-api.github.io/data/products.json";

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("max");

  const res = await fetch(MENU_URL);
  if (!res.ok) {
    throw new Error(`Menu request failed with status ${res.status}`);
  }

  const data: { products: RawProduct[] } = await res.json();
  return [...data.products.map(withMenuInfo), ...FAKE_PRODUCTS];
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}

export async function isOnMenu(productId: string) {
  const products = await getProducts();
  return products.some((product) => product.id === productId);
}
