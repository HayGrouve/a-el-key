"use client";

import { useRouter, usePathname } from "next/navigation";
import { ProductSidebar } from "@/components/products/ProductSidebar";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPagination } from "@/components/products/ProductPagination";
import { EmptyProductsState } from "@/components/products/EmptyProductsState";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { cn } from "@/lib/utils";

interface Filters {
  search: string;
  categories: string[];
}

interface ProductCatalogueProps {
  filters: Filters;
  products: { id: string; name: string; category: string; imageUrl?: string }[];
  total: number;
  page: number;
  totalPages: number;
}

export function ProductCatalogue({
  filters,
  products,
  total,
  page,
  totalPages,
}: ProductCatalogueProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, startLoading] = useTransition();

  // Ticked boxes show at once, while the server looks up the products.
  const [{ search, categories }, setFilters] = useOptimistic(filters);

  // Handlers
  const open = (next: Filters, nextPage = 1) => {
    const params = new URLSearchParams();
    if (next.search) params.set("q", next.search);
    if (next.categories.length > 0) {
      params.set("cat", next.categories.join(","));
    }
    if (nextPage > 1) params.set("p", String(nextPage));

    startLoading(() => {
      setFilters(next);
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const handleSearchChange = (value: string) =>
    open({ search: value, categories });
  const handleCategoriesChange = (value: string[]) =>
    open({ search, categories: value });
  const handleClearAll = () => open({ search: "", categories: [] });
  const handlePageChange = (value: number) =>
    open({ search, categories }, value);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="text-muted-foreground mb-8 flex items-center space-x-2 overflow-x-auto pb-2 text-sm whitespace-nowrap">
        <Link
          href="/"
          className="hover:text-brand-blue flex items-center gap-1 transition-colors"
        >
          <Home className="size-4" />
          Начало
        </Link>
        <ChevronRight className="size-4" />
        <span className="text-brand-blue font-bold">Продукти</span>
        {categories.length > 0 && (
          <>
            <ChevronRight className="size-4" />
            <span className="max-w-[200px] truncate">
              {categories.join(", ")}
            </span>
          </>
        )}
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <ProductSidebar
          search={search}
          selectedCategories={categories}
          onSearchChange={handleSearchChange}
          onCategoriesChange={handleCategoriesChange}
          onClearAll={handleClearAll}
        />

        {/* Results */}
        <div
          className={cn("flex-1 transition-opacity", isLoading && "opacity-50")}
          aria-busy={isLoading}
        >
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="font-heading text-brand-blue text-3xl font-bold md:text-4xl">
                Каталог Продукти
              </h1>
              <p className="text-muted-foreground mt-1">
                {`Намерени ${total} резултата`}
              </p>
            </div>
          </div>

          {products.length === 0 ? (
            <EmptyProductsState onClearFilters={handleClearAll} />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    category={product.category}
                    imageUrl={product.imageUrl}
                    index={index}
                  />
                ))}
              </div>

              <ProductPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
