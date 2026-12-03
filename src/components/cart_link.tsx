import Link from "next/link";
import { CartIcon } from "./icons";

// TODO: CARTR needs work
export function CartLink() {
  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className="relative p-2 hover:bg-border"
    >
      <CartIcon />
    </Link>
  );
}
