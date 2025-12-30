"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ProductSidebar } from "@/components/products/ProductSidebar";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPagination } from "@/components/products/ProductPagination";
import { EmptyProductsState } from "@/components/products/EmptyProductsState";
import { ProductGridSkeleton } from "@/components/products/ProductGridSkeleton";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Suspense, useMemo } from "react";

const ITEMS_PER_PAGE = 12;

function ProductsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get state from URL
  const search = searchParams.get("q") ?? "";
  const categoriesParam = searchParams.get("cat");
  const categories = categoriesParam ? categoriesParam.split(",") : [];
  const page = parseInt(searchParams.get("p") ?? "1", 10);

  // Fetch data
  const products = useQuery(api.products.getFiltered, {
    search: search || undefined,
    categories: categories.length > 0 ? categories : undefined,
  });

  // Derived state
  const { paginatedProducts, totalPages } = useMemo(() => {
    if (!products) return { paginatedProducts: [], totalPages: 0 };
    
    const total = products.length;
    const totalP = Math.ceil(total / ITEMS_PER_PAGE);
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    
    return {
      paginatedProducts: products.slice(start, end),
      totalPages: totalP,
    };
  }, [products, page]);

  // Handlers
  const updateUrl = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    // Reset page if filters change (except when changing page)
    if (!newParams.p) {
      params.delete("p");
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearchChange = (val: string) => {
    updateUrl({ q: val });
  };

  const handleCategoriesChange = (cats: string[]) => {
    updateUrl({ cat: cats.length > 0 ? cats.join(",") : null });
  };

  const handleClearAll = () => {
    updateUrl({ q: null, cat: null, p: null });
  };

  const handlePageChange = (p: number) => {
    updateUrl({ p: p.toString() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <Link href="/" className="hover:text-brand-blue flex items-center gap-1 transition-colors">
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

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <ProductSidebar
          search={search}
          selectedCategories={categories}
          onSearchChange={handleSearchChange}
          onCategoriesChange={handleCategoriesChange}
          onClearAll={handleClearAll}
        />

        {/* Results */}
        <div className="flex-1">
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
                Каталог Продукти
              </h1>
              <p className="text-muted-foreground mt-1">
                {products ? (
                  `Намерени ${products.length} резултата`
                ) : (
                  "Зареждане на продукти..."
                )}
              </p>
            </div>
          </div>

          {products === undefined ? (
            <ProductGridSkeleton />
          ) : products.length === 0 ? (
            <EmptyProductsState
              onClearFilters={handleClearAll}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedProducts.map((product, index) => (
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

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-12">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-8" />
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-64 h-[400px] bg-muted animate-pulse rounded-xl" />
          <div className="flex-1">
            <ProductGridSkeleton />
          </div>
        </div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}

