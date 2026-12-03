"use client";

import { startTransition } from "react";
import { useToast } from "@/components/ui/toast";
import { addToCart } from "@/lib/cart/actions";

type Props = {
  productId: string;
  productName: string;
};

export function AddToCartButton({ productId, productName }: Props) {
  const showToast = useToast();

  function handleClick() {
    showToast(`Added ${productName} to cart`);

    startTransition(async () => {
      try {
        await addToCart(productId);
      } catch {
        showToast(`Couldn't add ${productName}. Please try again.`);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-text transition-opacity hover:opacity-90"
    >
      Add to cart
    </button>
  );
}
