import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackButton } from "@/components/ui/back-button";
import {
  ProductDetails,
  ProductDetailsSkeleton,
} from "@/components/menu/product-details";
import { getProductBySlug, getProducts } from "@/lib/menu/products";
import { unsplashUrl } from "@/lib/unsplash";

type Props = PageProps<"/products/[slug]">;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [
        {
          url: unsplashUrl(product.image, { width: 1200, height: 630 }),
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <>
      <BackButton />
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </>
  );
}

async function ProductContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetails product={product} />;
}
