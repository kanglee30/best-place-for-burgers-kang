import type { Product } from "@/lib/products";
import { ProductCard, ProductCardSkeleton } from "./product_card";

const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

/** first row */
const FIRST_ROW_COUNT = 3;
const SKELETON_COUNT = 6;
const skeletonKeys = [...Array(SKELETON_COUNT).keys()];

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-muted">
        Nothing on the menu. Too bad.
      </p>
    );
  }

  return (
    <ul className={gridClass}>
      {products.map((product, index) => (
        <li key={product.id}>
          {index === 0 ? (
            <ProductCard product={product} eagerImage highPriorityImage />
          ) : (
            <ProductCard
              product={product}
              eagerImage={index < FIRST_ROW_COUNT}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton() {
  return (
    <div className={gridClass} aria-hidden="true">
      {skeletonKeys.map((key) => (
        <ProductCardSkeleton key={key} />
      ))}
    </div>
  );
}
