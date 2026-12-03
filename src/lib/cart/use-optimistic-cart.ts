import { startTransition, useOptimistic } from "react";
import { runAction } from "@/lib/utils/action-result";
import { clearCart, updateQuantity } from "./actions";
import { changeItemQuantity, getCartTotal, type CartItem } from "./cart";

type Update = (items: CartItem[]) => CartItem[];

// on failure the optimistic items fall back to the server's when the transition ends
export function useOptimisticCart(
  serverItems: CartItem[],
  onError: (message: string) => void,
) {
  const [items, setOptimisticItems] = useOptimistic(
    serverItems,
    (current, update: Update) => update(current),
  );

  function changeQuantity(item: CartItem, quantity: number) {
    startTransition(async () => {
      setOptimisticItems((current) =>
        changeItemQuantity(current, item.product.id, quantity),
      );
      const result = await runAction(
        () => updateQuantity(item.product.id, quantity),
        `Couldn't update ${item.product.name}. Please try again.`,
      );
      if (!result.ok) onError(result.error);
    });
  }

  function clearAll() {
    startTransition(async () => {
      setOptimisticItems(() => []);
      const result = await runAction(
        clearCart,
        "Couldn't clear your cart. Please try again.",
      );
      if (!result.ok) onError(result.error);
    });
  }

  return { items, total: getCartTotal(items), changeQuantity, clearAll };
}
