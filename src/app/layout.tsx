import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeocitiesFooter } from "@/components/layout/geocities-footer";
import { Header } from "@/components/layout/header";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Burge'R'Us",
    template: "%s | Burge'R'Us",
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
          <Header />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
          <GeocitiesFooter />
        </ToastProvider>
      </body>
    </html>
  );
}
