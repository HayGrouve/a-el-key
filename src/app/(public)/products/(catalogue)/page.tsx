import { fetchQuery } from "convex/nextjs";
import { api } from "../../../../../convex/_generated/api";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { PRODUCTS_PER_PAGE } from "@/lib/constants";
import { pageFromAddress } from "@/lib/pagination";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/products",
  title: "Продукти",
  description:
    "Разгледайте нашия каталог от мебели по поръчка - кухни, спални, гардероби и детски стаи, изработени с майсторство и внимание.",
  shareTitle: "Продукти - Мебели Андрей Какрински",
  shareDescription: "Богат избор от мебели по поръчка за всеки дом.",
});

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const search = first(params.q);
  const categories = first(params.cat).split(",").filter(Boolean);

  const products = await fetchQuery(api.products.getFiltered, {
    search: search || undefined,
    categories: categories.length > 0 ? categories : undefined,
  });

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const page = pageFromAddress(first(params.p), totalPages);
  const start = (page - 1) * PRODUCTS_PER_PAGE;

  // Only what the cards of this page show is sent to the browser.
  return (
    <ProductCatalogue
      filters={{ search, categories }}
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
