import Link from "next/link";
import { Suspense } from "react";
import { CartLink, CartLinkWithCount } from "@/components/cart/cart-link";
import { SearchBox, SearchBoxFallback } from "@/components/menu/search-box";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { menuHref } from "@/lib/routes";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <Link href={menuHref()} className="text-lg font-bold">
          {/* Burger's last r doubles as the R */}
          Burge<span className="text-accent">&apos;R&apos;</span>Us
        </Link>

        <div className="ml-auto w-full max-w-xs">
          {/* needs a Suspense boundary on prerendered pages */}
          <Suspense fallback={<SearchBoxFallback />}>
            <SearchBox />
          </Suspense>
        </div>

        <ThemeToggle />

        {/* reads cart cookie, needs Suspense */}
        <Suspense fallback={<CartLink />}>
          <CartLinkWithCount />
        </Suspense>
      </div>
    </header>
  );
}
