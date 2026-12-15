"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ProductSidebar } from "@/components/products/ProductSidebar";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPagination } from "@/components/products/ProductPagination";
import { EmptyProductsState } from "@/components/products/EmptyProductsState";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import {
  catalogueAddress,
  pageFromAddress,
  type CatalogueFilters,
} from "@/lib/pagination";
import { cn } from "@/lib/utils";

interface ProductCatalogueProps {
  filters: CatalogueFilters;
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
  const [isLoading, startLoading] = useTransition();

  const address = useSearchParams();
  const asked: CatalogueFilters = {
    search: address.get("q") ?? "",
    categories: (address.get("cat") ?? "").split(",").filter(Boolean),
  };
  const askedPage = pageFromAddress(address.get("p") ?? "", totalPages);

  // A slow answer to an earlier search can replace that of a later one. The
  // address is right then, so its products are fetched again.
  const isOutdated =
    catalogueAddress(filters, page) !== catalogueAddress(asked, askedPage);
  useEffect(() => {
    if (isOutdated) startLoading(() => router.refresh());
  }, [isOutdated, router]);

  // Ticked boxes show at once, while the server looks up the products.
  const [{ search, categories }, setFilters] = useOptimistic(asked);

  // What the visitor typed, until the page shows the results for it. Results of
  // earlier letters can arrive in between and must not replace it.
  const [typed, setTyped] = useState<string | null>(null);
  const searchText = typed ?? search;

  // A search starts only here, half a second after the last letter.
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelSearch = () => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = null;
  };

  useEffect(() => {
    if (typed === asked.search && !searchTimer.current) setTyped(null);
  }, [typed, asked.search]);

  // Back and Forward show the search of that address, not what was typed.
  useEffect(() => {
    const forgetTyped = () => {
      cancelSearch();
      setTyped(null);
    };
    window.addEventListener("popstate", forgetTyped);
    return () => {
      window.removeEventListener("popstate", forgetTyped);
      cancelSearch();
    };
  }, []);

  // Handlers
  const open = (next: CatalogueFilters, nextPage = 1) => {
    cancelSearch();
    startLoading(() => {
      setFilters(next);
      router.push(catalogueAddress(next, nextPage));
    });
  };

  const handleSearchChange = (value: string) => {
    cancelSearch();
    setTyped(value);
    searchTimer.current = setTimeout(() => {
      searchTimer.current = null;
      if (value === search) setTyped(null);
      else open({ search: value, categories });
    }, 500);
  };
  const handleCategoriesChange = (value: string[]) =>
    open({ search: searchText, categories: value });
  const handleClearAll = () => {
    setTyped(null);
    open({ search: "", categories: [] });
  };
  // Letters typed just before start a new search, from its first page.
  const handlePageChange = (value: number) =>
    open({ search: searchText, categories }, searchText === search ? value : 1);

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
          search={searchText}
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
                addressOf={(value) =>
                  catalogueAddress({ search, categories }, value)
                }
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
