import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

type Props = {
  product: Product;
  eagerImage?: boolean;
  highPriorityImage?: boolean;
};

export function ProductCard({
  product,
  eagerImage = false,
  highPriorityImage = false,
}: Props) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-border">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          loading={eagerImage ? "eager" : "lazy"}
          fetchPriority={highPriorityImage ? "high" : undefined}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex items-baseline justify-between gap-3 p-4">
        <h2 className="font-semibold">{product.name}</h2>
        <p className="text-muted">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="aspect-4/3 animate-pulse bg-border" />
      <div className="flex items-baseline justify-between gap-3 p-4">
        <div className="h-5 w-2/3 animate-pulse rounded bg-border" />
        <div className="h-5 w-12 animate-pulse rounded bg-border" />
      </div>
    </div>
  );
}
