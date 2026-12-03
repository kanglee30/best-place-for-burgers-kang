import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/product_grid";
import { filterProducts } from "@/lib/filter_products";
import { getProducts } from "@/lib/products";

type Props = PageProps<"/">;

export default function MenuPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Menu</h1>

      <Suspense fallback={<ProductGridSkeleton />}>
        <MenuResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function MenuResults({ searchParams }: Pick<Props, "searchParams">) {
  const [{ search }, allProducts] = await Promise.all([
    searchParams,
    getProducts(),
  ]);
  const query = typeof search === "string" ? search : "";

  return <ProductGrid products={filterProducts(allProducts, query)} />;
}
