"use server";

import { isOnMenu } from "@/lib/menu/products";
import type { ActionResult } from "@/lib/utils/action-result";
import { addItem, mergeCarts, setQuantity } from "./cart";
import {
  deleteRecentCart,
  readCart,
  readRecentCart,
  writeCart,
  writeRecentCart,
} from "./cookie";

// actions are public endpoints, any client can send any arguments:
// check them first, return expected failures instead of throwing

const OK: ActionResult = { ok: true };

const NOT_ON_MENU: ActionResult = {
  ok: false,
  error: "That item isn't on the menu anymore.",
};

export async function addToCart(productId: string): Promise<ActionResult> {
  if (!(await isOnMenu(productId))) return NOT_ON_MENU;

  await writeCart(addItem(await readCart(), productId));
  return OK;
}

export async function updateQuantity(
  productId: string,
  quantity: number,
): Promise<ActionResult> {
  if (!Number.isInteger(quantity)) {
    return { ok: false, error: "Quantity must be a whole number." };
  }
  if (!(await isOnMenu(productId))) return NOT_ON_MENU;

  await writeCart(setQuantity(await readCart(), productId, quantity));
  return OK;
}

export async function clearCart(): Promise<ActionResult> {
  const cart = await readCart();
  // keep a copy, the cart page offers it back
  if (Object.keys(cart).length > 0) await writeRecentCart(cart);
  await writeCart({});
  return OK;
}

export async function restoreRecentCart(): Promise<ActionResult> {
  const [cart, recent] = await Promise.all([readCart(), readRecentCart()]);
  await writeCart(mergeCarts(cart, recent));
  await deleteRecentCart();
  return OK;
}

export async function forgetRecentCart(): Promise<ActionResult> {
  await deleteRecentCart();
  return OK;
}
