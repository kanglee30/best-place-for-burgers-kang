"use server";

import { isOnMenu } from "@/lib/menu/product";
import { addItem, setQuantity } from "./cart";
import { readCart, writeCart } from "./cookie";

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
