import type { Product } from "@/lib/menu/products";
import { isRecord } from "@/lib/utils/validate";

export type Cart = Record<string, number>;

export type CartItem = {
  product: Product;
  quantity: number;
  total: number; // cents
};

export const MAX_QUANTITY = 20;

/** saved cart, drops anything malformed (cookie is user editable) */
export function cartFromJson(raw: string | undefined): Cart {
  if (!raw) return {};

  try {
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data)) return {};

    const cart: Cart = {};
    for (const [id, quantity] of Object.entries(data)) {
      if (
        typeof quantity === "number" &&
        Number.isInteger(quantity) &&
        quantity > 0
      ) {
        cart[id] = Math.min(quantity, MAX_QUANTITY);
      }
    }
    return cart;
  } catch {
    return {};
  }
}

export function setQuantity(cart: Cart, id: string, quantity: number): Cart {
  if (!Number.isInteger(quantity)) {
    throw new Error("Invalid quantity");
  }

  const next = { ...cart };
  if (quantity <= 0) {
    delete next[id];
  } else {
    next[id] = Math.min(quantity, MAX_QUANTITY);
  }
  return next;
}

export function addItem(cart: Cart, id: string): Cart {
  return setQuantity(cart, id, (cart[id] ?? 0) + 1);
}

/** other's quantities added on top, still capped */
export function mergeCarts(cart: Cart, other: Cart): Cart {
  return Object.entries(other).reduce(
    (merged, [id, quantity]) =>
      setQuantity(merged, id, (merged[id] ?? 0) + quantity),
    cart,
  );
}

export function canIncrease(quantity: number) {
  return quantity < MAX_QUANTITY;
}

export function countItems(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function toCartItems(cart: Cart, products: Product[]): CartItem[] {
  return products
    .filter((product) => cart[product.id])
    .map((product) => ({
      product,
      quantity: cart[product.id],
      total: product.price * cart[product.id],
    }));
}

export function changeItemQuantity(
  items: CartItem[],
  id: string,
  quantity: number,
): CartItem[] {
  const cart: Cart = Object.fromEntries(
    items.map((item) => [item.product.id, item.quantity]),
  );
  const products = items.map((item) => item.product);
  return toCartItems(setQuantity(cart, id, quantity), products);
}

export function getCartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.total, 0);
}
