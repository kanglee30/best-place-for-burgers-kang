import Link from "next/link";
import { CartIcon } from "@/components/ui/icons";
import { countItems, getCartItems } from "@/lib/cart/cart";
import { readCart } from "@/lib/cart/cookie";
import { getProducts } from "@/lib/menu/products";
import { cartHref } from "@/lib/routes";

// same count as cart page, skips ids no longer on the menu
export async function CartLinkWithCount() {
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  return <CartLink count={countItems(getCartItems(cart, products))} />;
}

export function CartLink({ count = 0 }: { count?: number }) {
  const label =
    count === 0 ? "Cart" : `Cart, ${count} ${count === 1 ? "item" : "items"}`;

  return (
    <Link
      href={cartHref()}
      aria-label={label}
      className="relative rounded-full p-2 hover:bg-border"
    >
      <CartIcon />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-accent px-1 text-center text-xs font-semibold leading-5 text-accent-text tabular-nums">
          {count}
        </span>
      )}
    </Link>
  );
}
