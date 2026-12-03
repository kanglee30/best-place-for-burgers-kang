import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils/format";
import type { Product } from "@/lib/menu/products";
import { productHref } from "@/lib/routes";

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
      href={productHref(product.slug)}
      // prefetch details too, no skeleton on open
      prefetch={true}
      className="group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-16/9 overflow-hidden bg-border">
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
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-muted">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
