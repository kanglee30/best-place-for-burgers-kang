"use client";

import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import type { CartItem } from "@/lib/cart/cart";
import { useOptimisticCart } from "@/lib/cart/use-optimistic-cart";
import { formatPrice } from "@/lib/format";
import { menuHref } from "@/lib/routes";
import { CartRow } from "./cart-row";

export function CartList({ items: serverItems }: { items: CartItem[] }) {
  const showToast = useToast();
  const { items, total, changeQuantity, clearAll } = useOptimisticCart(
    serverItems,
    showToast,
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
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={clearAll}
          className="rounded-full px-3 py-1 text-sm font-medium text-muted hover:bg-border hover:text-accent"
        >
          Clear all
        </button>
      </div>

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
