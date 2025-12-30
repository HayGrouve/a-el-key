"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedProducts() {
  const products = useQuery(api.products.getFeatured);

  // If loading
  if (products === undefined) {
    return (
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-4">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="aspect-video w-full rounded-xl" />
          ))}
        </div>
      </section>
    );
  }

  // If no featured products found
  if (products.length === 0) {
    return null; // Or show a specific "No projects yet" message
  }

  return (
    <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
            Избрани проекти
          </h2>
          <p className="text-muted-foreground text-lg">
            Разгледайте някои от последните ни реализации, създадени с внимание към всеки детайл.
          </p>
        </div>
        <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-bold" asChild>
          <Link href="/products">Всички продукти</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        {products.slice(0, 6).map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl ?? undefined}
          />
        ))}
      </div>
    </section>
  );
}

