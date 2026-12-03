"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { menuHref } from "@/lib/routes";

export function BackButton() {
  const router = useRouter();

  function goBack() {
    // new tab or shared link, nothing to go back to
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(menuHref());
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-text"
    >
      <ArrowLeftIcon width={16} height={16} />
      Go back
    </button>
  );
}
