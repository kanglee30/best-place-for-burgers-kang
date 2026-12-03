import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Suspense } from "react";
import { CartLink } from "@/components/cart/cart_link";
import { Header } from "@/components/layout/header";
import { ToastProvider } from "@/components/ui/toast";
import { countItems, getCartItems } from "@/lib/cart/cart";
import { readCart } from "@/lib/cart/cookie";
import { getProducts } from "@/lib/menu/product";
import "./global.css";

export const metadata: Metadata = {
  title: {
    default: "Burger Shop",
    template: "%s | Burger Shop",
  },
  description: "Order burgers, fries and more.",
};

const themeScript = `(function () {
  try {
    var theme = localStorage.getItem("theme");
    if (!theme) {
      theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} antialiased`}
      suppressHydrationWarning
    >
      {/* more details: https://nextjs.org/docs/app/guides/preventing-flash-before-hydration */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <ToastProvider>
          <Header
            cartLink={
              // reads cart cookie, needs Suspense
              <Suspense fallback={<CartLink />}>
                <CartLinkWithCount />
              </Suspense>
            }
          />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </ToastProvider>
      </body>
    </html>
  );
}

// same count as cart page, skips ids no longer on the menu
async function CartLinkWithCount() {
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  return <CartLink count={countItems(getCartItems(cart, products))} />;
}
