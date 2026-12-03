"use client";

import { GeistSans } from "geist/font/sans";
import ErrorPage from "./error";
import "./globals.css";

export default function GlobalError(props: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <title>Something went wrong</title>
        <main className="mx-auto max-w-5xl px-4 py-8">
          <ErrorPage {...props} />
        </main>
      </body>
    </html>
  );
}
