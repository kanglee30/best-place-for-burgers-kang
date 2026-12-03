import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { TrashIcon } from "@/components/ui/icons";
import { canIncrease, type CartItem } from "@/lib/cart/cart";
import { formatPrice } from "@/lib/utils/format";
import { productHref } from "@/lib/routes";

type Props = {
  item: CartItem;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
};

export function CartRow({ item, onDecrease, onIncrease, onRemove }: Props) {
  const { product, quantity, total } = item;

  return (
    <li className="flex flex-wrap items-center gap-4 p-4">
      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-border">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={productHref(product.slug)}
          className="font-semibold hover:underline"
        >
          {product.name}
        </Link>
        <p className="text-sm text-muted">{formatPrice(product.price)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <QuantityButton
          onClick={onDecrease}
          aria-label={`Decrease quantity of ${product.name}`}
        >
          −
        </QuantityButton>
        <span className="w-6 text-center tabular-nums">
          <span className="sr-only">Quantity </span>
          {quantity}
        </span>
        <QuantityButton
          onClick={onIncrease}
          disabled={!canIncrease(quantity)}
          aria-label={`Increase quantity of ${product.name}`}
        >
          +
        </QuantityButton>
      </div>

      <p className="w-20 text-right font-semibold tabular-nums">
        {formatPrice(total)}
      </p>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${product.name} from cart`}
        className="rounded-full p-2 text-muted hover:bg-border hover:text-accent geo:hover:bg-text geo:hover:text-bg"
      >
        <TrashIcon />
      </button>
    </li>
  );
}

function QuantityButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="h-8 w-8 rounded-full border border-border font-semibold hover:bg-border disabled:opacity-40 geo:hover:bg-text geo:hover:text-bg"
      {...props}
    />
  );
}
