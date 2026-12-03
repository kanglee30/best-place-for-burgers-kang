import { Suspense } from "react";
import { FilterLinks } from "@/components/menu/filter-links";
import { FilteredMenu } from "@/components/menu/filtered-menu";
import { ProductGrid } from "@/components/menu/product-grid";
import { getProducts } from "@/lib/menu/products";

export default async function MenuPage() {
  // cached, full menu in prerendered HTML
  const products = await getProducts();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Menu</h1>

      {/* filters only known per request, full menu as fallback */}
      <Suspense
        fallback={
          <>
            <FilterLinks filters={{}} />
            <ProductGrid products={products} />
          </>
        }
      >
        <FilteredMenu products={products} />
      </Suspense>
    </>
  );
}
