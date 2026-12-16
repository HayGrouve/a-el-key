import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../../../convex/_generated/api";
import { ProductDetailClient } from "./ProductDetailClient";
import { jsonLdHtml } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/seo";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Shared by the metadata and the page, so Convex is asked once.
const getProduct = cache((id: string) =>
  fetchQuery(api.products.getById, { id }),
);

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Продуктът не е намерен",
    };
  }

  return pageMetadata({
    path: `/products/${product._id}`,
    title: product.name,
    shareTitle: `${product.name} | Андрей Какрински`,
    description:
      product.description.slice(0, 160) +
      (product.description.length > 160 ? "..." : ""),
    shareImage: product.imageUrls[0] ?? undefined,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const relatedProducts = await fetchQuery(api.products.getRelated, {
    category: product.category,
    currentProductId: product._id,
  });

  // JSON-LD Structured Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.imageUrls,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "Андрей Какрински",
    },
    category: product.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(jsonLd)}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
