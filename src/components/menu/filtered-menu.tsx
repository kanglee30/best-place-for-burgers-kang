"use client";

import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/ui/empty-state";
import { TextLink } from "@/components/ui/text-link";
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
    <EmptyState message="No matches.">
      <TextLink href={menuHref()}>Clear filters</TextLink>
    </EmptyState>
  );
}
