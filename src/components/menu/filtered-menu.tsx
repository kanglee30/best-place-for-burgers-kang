"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { filterProducts } from "@/lib/menu/filter-products";
import type { Product } from "@/lib/menu/products";
import { menuHref, readMenuFilters } from "@/lib/routes";
import { FilterLinks } from "./filter-links";
import { ProductGrid } from "./product-grid";

export function FilteredMenu({ products }: { products: Product[] }) {
  const filters = readMenuFilters(useSearchParams());
  const matches = filterProducts(products, filters);

  return (
    <>
      <FilterLinks filters={filters} />
      {matches.length > 0 ? <ProductGrid products={matches} /> : <NoMatches />}
    </>
  );
}

function NoMatches() {
  return (
    <div className="py-16 text-center">
      <p className="mb-4 text-muted">No matches.</p>
      <Link href={menuHref()} className="font-semibold text-accent underline">
        Clear filters
      </Link>
    </div>
  );
}
