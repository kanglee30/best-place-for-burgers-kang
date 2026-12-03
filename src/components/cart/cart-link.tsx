import Link from "next/link";
import { CartIcon } from "@/components/ui/icons";
import { getCartCount } from "@/lib/cart/queries";
import { cartHref } from "@/lib/routes";
import { pluralize } from "@/lib/utils/format";

// no badge when the menu can't load
export async function CartLinkWithCount() {
  return <CartLink count={(await getCartCount()) ?? 0} />;
}

export function CartLink({ count = 0 }: { count?: number }) {
  const label = count === 0 ? "Cart" : `Cart, ${pluralize(count, "item")}`;

  return (
    <Link
      href={cartHref()}
      aria-label={label}
      className="relative rounded-full p-2 hover:bg-border geo:hover:bg-text geo:hover:text-bg"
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
