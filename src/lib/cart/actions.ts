"use server";

import { isOnMenu } from "@/lib/menu/products";
import { addItem, mergeCarts, setQuantity } from "./cart";
import {
  deleteRecentCart,
  readCart,
  readRecentCart,
  writeCart,
  writeRecentCart,
} from "./cookie";

async function throwIfNotOnMenu(productId: string) {
  if (!(await isOnMenu(productId))) {
    throw new Error("Unknown product");
  }
}

export async function addToCart(productId: string) {
  await throwIfNotOnMenu(productId);
  await writeCart(addItem(await readCart(), productId));
}

export async function updateQuantity(productId: string, quantity: number) {
  await throwIfNotOnMenu(productId);
  await writeCart(setQuantity(await readCart(), productId, quantity));
}

export async function clearCart() {
  const cart = await readCart();
  // keep a copy, the cart page offers it back
  if (Object.keys(cart).length > 0) await writeRecentCart(cart);
  await writeCart({});
}

export async function restoreRecentCart() {
  const [cart, recent] = await Promise.all([readCart(), readRecentCart()]);
  await writeCart(mergeCarts(cart, recent));
  await deleteRecentCart();
}

export async function forgetRecentCart() {
  await deleteRecentCart();
}
