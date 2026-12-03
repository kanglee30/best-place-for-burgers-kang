import { cacheLife } from "next/cache";
import { env } from "@/lib/env";
import { isNonEmptyString, isRecord } from "@/lib/utils/validate";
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

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("max");

  const res = await fetch(env.menuUrl);
  if (!res.ok) {
    throw new Error(`Menu request failed with status ${res.status}`);
  }

  const feed = productsFromJson(await res.json());
  return [...feed.map(withMenuInfo), ...FAKE_PRODUCTS];
}

/** products, drops malformed ones */
export function productsFromJson(data: unknown): RawProduct[] {
  const list = isRecord(data) ? data.products : undefined;
  if (!Array.isArray(list)) {
    throw new Error("Menu feed has no products list");
  }

  const products = list.filter(isRawProduct);
  const skipped = list.length - products.length;
  if (skipped > 0) {
    console.warn(`Menu feed: skipped ${skipped} malformed products`);
  }
  return products;
}

function isRawProduct(value: unknown): value is RawProduct {
  if (!isRecord(value)) return false;
  const { id, name, price, image, description, calorie, slug } = value;

  return (
    isNonEmptyString(id) &&
    isNonEmptyString(name) &&
    isNonEmptyString(slug) &&
    typeof description === "string" &&
    // unsplashUrl() throws on a bad URL
    typeof image === "string" &&
    URL.canParse(image) &&
    typeof price === "number" &&
    Number.isInteger(price) &&
    price >= 0 &&
    typeof calorie === "number" &&
    Number.isFinite(calorie) &&
    calorie >= 0
  );
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}

export async function isOnMenu(productId: string) {
  const products = await getProducts();
  return products.some((product) => product.id === productId);
}
