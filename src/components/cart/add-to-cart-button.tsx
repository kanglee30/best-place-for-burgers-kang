"use client";

import { startTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { addToCart } from "@/lib/cart/actions";
import { runAction } from "@/lib/utils/action-result";

type Props = {
  productId: string;
  productName: string;
};

export function AddToCartButton({ productId, productName }: Props) {
  const showToast = useToast();

  function handleClick() {
    showToast(`Added ${productName} to cart`);

    startTransition(async () => {
      const result = await runAction(
        () => addToCart(productId),
        `Couldn't add ${productName}. Please try again.`,
      );
      if (!result.ok) showToast(result.error);
    });
  }

  return <Button onClick={handleClick}>Add to cart</Button>;
}
