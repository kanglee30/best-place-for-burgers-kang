"use client";

import { startTransition, useState } from "react";
import { useToast } from "@/components/ui/toast";
import { forgetRecentCart, restoreRecentCart } from "@/lib/cart/actions";

/** offers back the cart from the last Clear all */
export function RecentCartPrompt({ count }: { count: number }) {
  const showToast = useToast();
  // hides right away, the server drops the copy after
  const [answered, setAnswered] = useState(false);

  function answer(action: () => Promise<void>) {
    setAnswered(true);
    startTransition(async () => {
      try {
        await action();
      } catch {
        setAnswered(false);
        showToast("Something went wrong. Please try again.");
      }
    });
  }

  if (answered) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 transition duration-200 starting:opacity-0">
      <p>
        <span className="font-semibold">Want your recent cart back?</span>{" "}
        <span className="text-muted">
          {count} {count === 1 ? "item" : "items"}
        </span>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => answer(restoreRecentCart)}
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-text transition-opacity hover:opacity-90"
        >
          Restore
        </button>
        <button
          type="button"
          onClick={() => answer(forgetRecentCart)}
          className="rounded-full px-4 py-2 text-sm font-semibold text-muted hover:bg-border"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}
