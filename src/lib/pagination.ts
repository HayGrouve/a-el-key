/** The page an address asks for, kept between 1 and the last page. */
export function pageFromAddress(value: string, totalPages: number): number {
  const page = /^\d+$/.test(value) ? Number(value) : 1;
  return Math.min(Math.max(page, 1), Math.max(totalPages, 1));
}

export interface CatalogueFilters {
  search: string;
  categories: string[];
}

/** The address of one page of the catalogue, with its filters. */
export function catalogueAddress(filters: CatalogueFilters, page = 1): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("q", filters.search);
  if (filters.categories.length > 0) {
    params.set("cat", filters.categories.join(","));
  }
  if (page > 1) params.set("p", String(page));
  return params.size > 0 ? `/products?${params.toString()}` : "/products";
}
