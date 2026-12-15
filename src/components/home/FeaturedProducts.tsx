import { connection } from "next/server";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../convex/_generated/api";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { MAX_FEATURED_PRODUCTS } from "@/lib/constants";

export function FeaturedProductsSkeleton() {
  return (
    <section className="container mx-auto px-4 py-24">
      <div className="mb-12 flex items-end justify-between">
        <div className="space-y-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="aspect-video w-full rounded-xl" />
        ))}
      </div>
    </section>
  );
}

async function loadFeatured() {
  try {
    return await fetchQuery(api.products.getFeatured);
  } catch (error) {
    // The rest of the home page is still worth showing.
    console.error("Featured products did not load", error);
    return [];
  }
}

export async function FeaturedProducts() {
  await connection();
  const products = await loadFeatured();

  // If no featured products found
  if (products.length === 0) {
    return null; // Or show a specific "No projects yet" message
  }

  return (
    <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-heading text-brand-blue text-3xl font-bold md:text-4xl">
            Избрани проекти
          </h2>
          <p className="text-muted-foreground text-lg">
            Разгледайте някои от последните ни реализации, създадени с внимание
            към всеки детайл.
          </p>
        </div>
        <Button
          variant="outline"
          className="border-brand-blue text-brand-blue hover:bg-brand-blue font-bold hover:text-white"
          asChild
        >
          <Link href="/products">Всички продукти</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, MAX_FEATURED_PRODUCTS).map((product, index) => (
          <ProductCard
            key={product._id}
            id={product._id}
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl ?? undefined}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
