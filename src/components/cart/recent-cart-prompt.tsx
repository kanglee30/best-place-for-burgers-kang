"use client";

import { startTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { forgetRecentCart, restoreRecentCart } from "@/lib/cart/actions";
import { runAction, type ActionResult } from "@/lib/utils/action-result";
import { pluralize } from "@/lib/utils/format";

/** offers back the cart from the last Clear all */
export function RecentCartPrompt({ count }: { count: number }) {
  const showToast = useToast();
  // hides right away, the server drops the copy after
  const [answered, setAnswered] = useState(false);

  function answer(action: () => Promise<ActionResult>) {
    setAnswered(true);
    startTransition(async () => {
      const result = await runAction(
        action,
        "Something went wrong. Please try again.",
      );
      if (!result.ok) {
        setAnswered(false);
        showToast(result.error);
      }
    });
  }

  if (answered) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 transition duration-200 starting:opacity-0">
      <p>
        <span className="font-semibold">Want your recent cart back?</span>{" "}
        <span className="text-muted">{pluralize(count, "item")}</span>
      </p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => answer(restoreRecentCart)}>
          Restore
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => answer(forgetRecentCart)}
        >
          No thanks
        </Button>
      </div>
    </div>
  );
}
