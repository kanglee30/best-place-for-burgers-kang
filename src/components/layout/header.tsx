import Link from "next/link";
import { Suspense } from "react";
import { CartLink, CartLinkWithCount } from "@/components/cart/cart-link";
import { SearchBox, SearchBoxFallback } from "@/components/menu/search-box";
import { BurgerIcon } from "@/components/ui/icons";
import { Marquee } from "@/components/ui/marquee";
import { RainbowText } from "@/components/ui/rainbow-text";
import { GeocitiesToggle, ThemeToggle } from "@/components/ui/theme-toggle";
import { menuHref } from "@/lib/routes";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/80 backdrop-blur-md geo:starfield">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap">
        <Link href={menuHref()} className="text-lg font-bold">
          <span className="geo:hidden">
            {/* Burger's last r doubles as the R */}
            Burge<span className="text-accent">&apos;R&apos;</span>Us
          </span>
          <span className="hidden items-center gap-2 geo:inline-flex sm:text-3xl">
            <BurgerIcon
              width={32}
              height={32}
              className="hidden motion-safe:animate-spin sm:block"
            />
            <RainbowText text="Burge'R'Us" />
          </span>
        </Link>

        <div className="order-last w-full sm:order-none sm:ml-auto sm:max-w-xs">
          {/* needs a Suspense boundary on prerendered pages */}
          <Suspense fallback={<SearchBoxFallback />}>
            <SearchBox />
          </Suspense>
        </div>

        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <ThemeToggle />
          <GeocitiesToggle />

          {/* reads cart cookie, needs Suspense */}
          <Suspense fallback={<CartLink />}>
            <CartLinkWithCount />
          </Suspense>
        </div>
      </div>

      <div className="hidden border-t border-border py-1 text-sm geo:block">
        <Marquee>
          *** welcome to burge&apos;r&apos;us *** hot burgers on the information
          superhighway *** now with 100% more cheese *** sign my guestbook!!!
          ***
        </Marquee>
      </div>
    </header>
  );
}
