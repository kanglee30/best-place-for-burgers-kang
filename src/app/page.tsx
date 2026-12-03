import { Suspense } from "react";
import { FilterLinks } from "@/components/menu/filter_link";
import { FilteredMenu } from "@/components/menu/filtered_menu";
import { ProductGrid } from "@/components/menu/product_grid";
import { getProducts } from "@/lib/menu/product";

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
