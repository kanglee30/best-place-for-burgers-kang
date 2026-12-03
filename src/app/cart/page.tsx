import type { Metadata } from "next";
import { Suspense } from "react";
import { CartList } from "@/components/cart/cart_list";
import { getCartItems } from "@/lib/cart/cart";
import { readCart } from "@/lib/cart/cookie";
import { getProducts } from "@/lib/menu/product";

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
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  return <CartList items={getCartItems(cart, products)} />;
}
