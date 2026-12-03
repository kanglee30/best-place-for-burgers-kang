import Link from "next/link";
import { CartIcon } from "@/components/ui/icon";
import { cartHref } from "@/lib/route";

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
