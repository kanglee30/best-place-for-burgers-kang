import "server-only";
import { cookies } from "next/headers";
import { cartFromJson, type Cart } from "./cart";

const CART_COOKIE = "cart";
// copy kept by Clear all, until restored or dismissed
const RECENT_CART_COOKIE = "recent-cart";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function readCart() {
  return read(CART_COOKIE);
}

export async function writeCart(cart: Cart) {
  await write(CART_COOKIE, cart);
}

export async function readRecentCart() {
  return read(RECENT_CART_COOKIE);
}

export async function writeRecentCart(cart: Cart) {
  await write(RECENT_CART_COOKIE, cart);
}

export async function deleteRecentCart() {
  const cookieStore = await cookies();
  cookieStore.delete({ name: RECENT_CART_COOKIE, path: "/" });
}

async function read(name: string): Promise<Cart> {
  const cookieStore = await cookies();
  return cartFromJson(cookieStore.get(name)?.value);
}

async function write(name: string, cart: Cart) {
  const cookieStore = await cookies();
  cookieStore.set(name, JSON.stringify(cart), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
}
