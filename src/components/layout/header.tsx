import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { SearchBox, SearchBoxFallback } from "@/components/menu/search_box";
import { ThemeToggle } from "@/components/ui/theme_toggle";
import { menuHref } from "@/lib/route";

export function Header({ cartLink }: { cartLink: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <Link href={menuHref()} className="text-lg font-bold">
          Burger<span className="text-accent">Shop</span>
        </Link>

        <div className="ml-auto w-full max-w-xs">
          {/* needs a Suspense boundary on prerendered pages */}
          <Suspense fallback={<SearchBoxFallback />}>
            <SearchBox />
          </Suspense>
        </div>

        <ThemeToggle />

        {cartLink}
      </div>
    </header>
  );
}
