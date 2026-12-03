import { startTransition, useOptimistic } from "react";
import { clearCart, updateQuantity } from "./actions";
import { changeItemQuantity, getCartTotal, type CartItem } from "./cart";

type Update = (items: CartItem[]) => CartItem[];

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
      try {
        await updateQuantity(item.product.id, quantity);
      } catch {
        onError(`Couldn't update ${item.product.name}. Please try again.`);
      }
    });
  }

  function clearAll() {
    startTransition(async () => {
      setOptimisticItems(() => []);
      try {
        await clearCart();
      } catch {
        onError("Couldn't clear your cart. Please try again.");
      }
    });
  }

  return { items, total: getCartTotal(items), changeQuantity, clearAll };
}
