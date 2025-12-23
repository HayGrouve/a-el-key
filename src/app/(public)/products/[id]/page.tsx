import type { Metadata } from "next";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import { ProductDetailClient } from "./ProductDetailClient";
import { fetchQuery } from "convex/nextjs";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchQuery(api.products.getById, {
    id: id as Id<"products">,
  });

  if (!product) {
    return {
      title: "Продуктът не е намерен | Андрей Какрински",
    };
  }

  const title = `${product.name} | Мебели на Андрей Какрински`;
  const description =
    product.description.slice(0, 160) +
    (product.description.length > 160 ? "..." : "");
  const imageUrl = product.imageUrls[0] ?? "/logo.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: imageUrl }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  // JSON-LD Structured Data for SEO
  const product = await fetchQuery(api.products.getById, {
    id: id as Id<"products">,
  });

  const jsonLd = product
    ? {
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
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient productId={id as Id<"products">} />
    </>
  );
}
