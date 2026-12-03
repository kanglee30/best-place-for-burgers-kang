import type { Metadata } from "next";
import { Suspense } from "react";
import { CartList } from "@/components/cart/cart-list";
import { RecentCartPrompt } from "@/components/cart/recent-cart-prompt";
import { getCartItems, getRecentCartCount } from "@/lib/cart/queries";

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
  const [items, recentCount] = await Promise.all([
    getCartItems(),
    getRecentCartCount(),
  ]);

  return (
    <>
      {recentCount > 0 && <RecentCartPrompt count={recentCount} />}
      <CartList items={items} />
    </>
  );
}
