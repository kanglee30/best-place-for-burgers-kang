import type { Metadata } from "next";
import { Suspense } from "react";
import { CartList } from "@/components/cart/cart-list";
import { RecentCartPrompt } from "@/components/cart/recent-cart-prompt";
import { countItems, getCartItems } from "@/lib/cart/cart";
import { readCart, readRecentCart } from "@/lib/cart/cookie";
import { getProducts } from "@/lib/menu/products";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Your cart</h1>
      <Suspense fallback={<p className="text-muted">Loading your cart…</p>}>
        <CartContents />
      </Suspense>
    </>
  );
}

async function CartContents() {
  const [cart, recent, products] = await Promise.all([
    readCart(),
    readRecentCart(),
    getProducts(),
  ]);
  const recentCount = countItems(getCartItems(recent, products));

  return (
    <>
      {recentCount > 0 && <RecentCartPrompt count={recentCount} />}
      <CartList items={getCartItems(cart, products)} />
    </>
  );
}
