import { ProductGridSkeleton } from "@/components/products/ProductGridSkeleton";

export default function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-muted mb-8 h-8 w-48 animate-pulse rounded" />
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="bg-muted hidden h-[400px] w-64 animate-pulse rounded-xl lg:block" />
        <div className="flex-1">
          <ProductGridSkeleton />
        </div>
      </div>
    </div>
  );
}
