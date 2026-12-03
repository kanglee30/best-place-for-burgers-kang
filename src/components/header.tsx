import Link from "next/link";
import { Suspense } from "react";
import { CartLink } from "./cart_link";
import { SearchBox, SearchBoxFallback } from "./search_products";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          Burger<span className="text-accent">Shop</span>
        </Link>

        <div className="ml-auto w-full max-w-xs">
          <Suspense fallback={<SearchBoxFallback />}>
            <SearchBox />
          </Suspense>
        </div>

        <CartLink />
      </div>
    </header>
  );
}
