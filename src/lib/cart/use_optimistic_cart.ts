import { startTransition, useOptimistic } from "react";
import { updateQuantity } from "./action";
import { changeItemQuantity, getCartTotal, type CartItem } from "./cart";

type QuantityChange = { id: string; quantity: number };

export function useOptimisticCart(
  serverItems: CartItem[],
  onError: (item: CartItem) => void,
) {
  const [items, setOptimisticQuantity] = useOptimistic(
    serverItems,
    (current, { id, quantity }: QuantityChange) =>
      changeItemQuantity(current, id, quantity),
  );

  function changeQuantity(item: CartItem, quantity: number) {
    startTransition(async () => {
      setOptimisticQuantity({ id: item.product.id, quantity });
      try {
        await updateQuantity(item.product.id, quantity);
      } catch {
        onError(item);
      }
    });
  }

  return { items, total: getCartTotal(items), changeQuantity };
}
