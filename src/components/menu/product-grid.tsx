import { groupByCategory } from "@/lib/menu/menu-info";
import type { Product } from "@/lib/menu/products";
import { ProductCard } from "./product-card";

/** first row, above the fold */
const FIRST_ROW_COUNT = 3;

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="space-y-10">
      {groupByCategory(products).map((section, sectionIndex) => (
        <section key={section.category}>
          <h2 className="mb-4 text-xl font-bold">{section.title}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {section.products.map((product, index) => {
              // first section's first row only
              const firstRow = sectionIndex === 0 && index < FIRST_ROW_COUNT;
              return (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    eagerImage={firstRow}
                    highPriorityImage={firstRow && index === 0}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
