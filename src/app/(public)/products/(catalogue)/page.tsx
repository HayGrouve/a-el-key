import { cache } from "react";
import { fetchQuery } from "convex/nextjs";
import { api } from "../../../../../convex/_generated/api";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { PRODUCTS_PER_PAGE } from "@/lib/constants";
import { catalogueAddress, pageFromAddress } from "@/lib/pagination";
import { pageMetadata } from "@/lib/seo";

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

// Shared by the metadata and the page, so Convex is asked once.
const findProducts = cache((search: string, category: string) => {
  const categories = category.split(",").filter(Boolean);
  return fetchQuery(api.products.getFiltered, {
    search: search || undefined,
    categories: categories.length > 0 ? categories : undefined,
  });
});

async function loadCatalogue({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = first(params.q);
  const category = first(params.cat);
  const products = await findProducts(search, category);
  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

  return {
    filters: { search, categories: category.split(",").filter(Boolean) },
    products,
    totalPages,
    page: pageFromAddress(first(params.p), totalPages),
  };
}

export async function generateMetadata(props: ProductsPageProps) {
  const { filters, page } = await loadCatalogue(props);
  // A filtered list repeats products of the full catalogue, so it points there.
  const isFiltered = filters.search !== "" || filters.categories.length > 0;
  const ownPage = isFiltered ? 1 : page;

  return pageMetadata({
    path: catalogueAddress({ search: "", categories: [] }, ownPage),
    title: ownPage > 1 ? `Продукти – страница ${ownPage}` : "Продукти",
    description:
      "Разгледайте нашия каталог от мебели по поръчка - кухни, спални, гардероби и детски стаи, изработени с майсторство и внимание.",
    shareTitle: "Продукти - Мебели Андрей Какрински",
    shareDescription: "Богат избор от мебели по поръчка за всеки дом.",
  });
}

export default async function ProductsPage(props: ProductsPageProps) {
  const { filters, products, totalPages, page } = await loadCatalogue(props);
  const start = (page - 1) * PRODUCTS_PER_PAGE;

  // Only what the cards of this page show is sent to the browser.
  return (
    <ProductCatalogue
      filters={filters}
      products={products
        .slice(start, start + PRODUCTS_PER_PAGE)
        .map(({ _id, name, category, imageUrl }) => ({
          id: _id,
          name,
          category,
          imageUrl: imageUrl ?? undefined,
        }))}
      total={products.length}
      page={page}
      totalPages={totalPages}
    />
  );
}
