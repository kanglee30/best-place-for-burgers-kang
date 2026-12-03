"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 text-3xl font-bold">Something went wrong</h1>
      <p className="mb-4 text-muted">
        We failed. It&apos;s not you. It&apos;s us.
      </p>
      <button
        type="button"
        onClick={retry}
        className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-text"
      >
        Try again
      </button>
    </div>
  );
}
