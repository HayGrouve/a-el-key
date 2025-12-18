"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

const PLACEHOLDER_PRODUCTS = [
  {
    _id: "p1",
    name: "Модерна Кухня по Поръчка",
    category: "Кухни",
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop",
  },
  {
    _id: "p2",
    name: "Гардероб от Масивно Дърво",
    category: "Гардероби",
    imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=2070&auto=format&fit=crop",
  },
  {
    _id: "p3",
    name: "Детска Стая 'Мечта'",
    category: "Детски стаи",
    imageUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2070&auto=format&fit=crop",
  },
];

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

  // Use real products if available, otherwise use placeholders
  const displayProducts = products.length > 0 ? products.slice(0, 6) : PLACEHOLDER_PRODUCTS;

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
        {displayProducts.map((product) => {
          // In a real scenario, we would use convex to get a URL for product.images[0]
          // For the placeholder or initial implementation, we'll try to find an imageUrl
          const imageUrl = "imageUrl" in product 
            ? product.imageUrl 
            : undefined;

          return (
            <ProductCard
              key={product._id}
              id={product._id}
              name={product.name}
              category={product.category}
              imageUrl={imageUrl}
              isPlaceholder={products.length === 0}
            />
          );
        })}
      </div>
    </section>
  );
}

