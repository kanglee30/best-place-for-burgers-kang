"use client";

import { useSearchParams } from "next/navigation";
import { filterProducts } from "@/lib/menu/filter_product";
import type { Product } from "@/lib/menu/product";
import { readMenuFilters } from "@/lib/route";
import { FilterLinks } from "./filter_link";
import { ProductGrid } from "./product_grid";

export function FilteredMenu({ products }: { products: Product[] }) {
  const filters = readMenuFilters(useSearchParams());

  return (
    <>
      <FilterLinks filters={filters} />
      <ProductGrid products={filterProducts(products, filters)} />
    </>
  );
}
