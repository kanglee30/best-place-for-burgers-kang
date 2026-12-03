"use client";

import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import type { CartItem } from "@/lib/cart/cart";
import { useOptimisticCart } from "@/lib/cart/use_optimistic_cart";
import { formatPrice } from "@/lib/format";
import { menuHref } from "@/lib/route";
import { CartRow } from "./cart_row";

export function CartList({ items: serverItems }: { items: CartItem[] }) {
  const showToast = useToast();
  const { items, total, changeQuantity } = useOptimisticCart(
    serverItems,
    (item) =>
      showToast(`Couldn't update ${item.product.name}. Please try again.`),
  );

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-muted">Your cart is empty.</p>
        <Link href={menuHref()} className="font-semibold text-accent underline">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <>
      <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {items.map((item) => (
          <CartRow
            key={item.product.id}
            item={item}
            onDecrease={() => changeQuantity(item, item.quantity - 1)}
            onIncrease={() => changeQuantity(item, item.quantity + 1)}
            onRemove={() => changeQuantity(item, 0)}
          />
        ))}
      </ul>

      <p className="mt-6 flex justify-between text-xl font-bold">
        <span>Total</span>
        {/* tabular-nums: same width digits */}
        <span className="tabular-nums">{formatPrice(total)}</span>
      </p>
    </>
  );
}
