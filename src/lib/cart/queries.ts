import "server-only";
import { getProducts } from "@/lib/menu/products";
import { countItems, toCartItems } from "./cart";
import { readCart, readRecentCart } from "./cookie";

// r looking at the cart: what's in it, how many items, the badge count.

export async function getCartItems() {
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  return toCartItems(cart, products);
}

/** items in the copy Clear all kept */
export async function getRecentCartCount() {
  const [recent, products] = await Promise.all([
    readRecentCart(),
    getProducts(),
  ]);
  return countItems(toCartItems(recent, products));
}

/** header badge, null when the menu can't load (header is on every page) */
export async function getCartCount(): Promise<number | null> {
  const [cart, products] = await Promise.all([
    readCart(),
    getProducts().catch((error: unknown) => {
      console.error("Cart count: menu unavailable", error);
      return null;
    }),
  ]);
  if (!products) return null;

  return countItems(toCartItems(cart, products));
}
