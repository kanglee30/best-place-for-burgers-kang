import "server-only";
import { cookies } from "next/headers";
import { cartFromJson, type Cart } from "./cart";

const CART_COOKIE = "cart";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function readCart(): Promise<Cart> {
  const cookieStore = await cookies();
  return cartFromJson(cookieStore.get(CART_COOKIE)?.value);
}

export async function writeCart(cart: Cart) {
  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE, JSON.stringify(cart), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
}
