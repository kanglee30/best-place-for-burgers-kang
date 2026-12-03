import Image from "next/image";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { formatPrice } from "@/lib/utils/format";
import type { Product } from "@/lib/menu/products";

type Props = {
  product: Product;
};

export function ProductDetails({ product }: Props) {
  return (
    <article className="mt-6 grid gap-8 md:grid-cols-2">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-border">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 768px) 480px, 100vw"
          // main image, loading it early
          preload
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-start gap-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
        <p className="text-muted">{product.description}</p>

        <dl className="rounded-xl border border-border px-4 py-3 text-sm">
          <dt className="text-muted">Calories</dt>
          <dd className="font-semibold">{product.calorie} Cal</dd>
        </dl>

        <AddToCartButton productId={product.id} productName={product.name} />
      </div>
    </article>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="mt-6 grid gap-8 md:grid-cols-2" aria-hidden="true">
      <div className="aspect-4/3 animate-pulse rounded-2xl bg-border" />
      <div className="flex flex-col gap-4">
        <div className="h-9 w-2/3 animate-pulse rounded bg-border" />
        <div className="h-8 w-24 animate-pulse rounded bg-border" />
        <div className="h-16 animate-pulse rounded bg-border" />
      </div>
    </div>
  );
}
