"use client";

import type { FunctionReturnType } from "convex/server";
import type { api } from "../../../../../convex/_generated/api";
import { useRouter } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ContactDialog } from "@/components/products/ContactDialog";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ChevronRight, Home, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

interface ProductDetailClientProps {
  product: NonNullable<FunctionReturnType<typeof api.products.getById>>;
  relatedProducts: FunctionReturnType<typeof api.products.getRelated>;
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();

  // Smooth scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product._id]);

  const handleBack = () => {
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push("/products");
    }
  };

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Actions */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <nav className="text-muted-foreground flex items-center space-x-2 overflow-x-auto pb-2 text-sm whitespace-nowrap">
            <Link
              href="/"
              className="hover:text-brand-blue flex items-center gap-1 transition-colors"
            >
              <Home className="size-4" />
              Начало
            </Link>
            <ChevronRight className="size-4" />
            <Link
              href="/products"
              className="hover:text-brand-blue transition-colors"
            >
              Продукти
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-brand-blue max-w-[200px] truncate font-bold">
              {product.name}
            </span>
          </nav>

          <Button
            variant="ghost"
            onClick={handleBack}
            className="text-muted-foreground hover:text-brand-blue w-fit gap-2"
          >
            <ArrowLeft className="size-4" />
            Назад към резултатите
          </Button>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <ProductGallery
              images={product.imageUrls.filter(
                (url): url is string => url !== null,
              )}
              name={product.name}
            />
          </div>

          <div className="animate-in fade-in slide-in-from-right-8 flex flex-col space-y-8 duration-700">
            <div className="space-y-4">
              <Badge className="bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 border-none px-3 py-1 text-sm font-bold">
                {product.category}
              </Badge>
              <h1 className="font-heading text-brand-blue text-4xl leading-tight font-bold md:text-5xl">
                {product.name}
              </h1>
              <div className="text-muted-foreground flex items-center gap-4 text-sm">
                <span>Проект по поръчка</span>
                <span>•</span>
                <span>ID: {product._id.toString().slice(-6)}</span>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h3 className="text-foreground mb-4 text-xl font-bold">
                Описание на проекта
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="space-y-6 border-t pt-8">
              <div className="bg-brand-blue/5 border-brand-blue/10 space-y-4 rounded-2xl border p-6">
                <h4 className="text-brand-blue flex items-center gap-2 font-bold">
                  <MessageCircle className="size-5" />
                  Харесва ли Ви този проект?
                </h4>
                <p className="text-muted-foreground text-sm">
                  Можем да изработим подобен дизайн, съобразен с Вашите размери
                  и предпочитания. Заявете безплатна консултация и оферта.
                </p>
                <ContactDialog productName={product.name}>
                  <Button className="bg-brand-blue hover:bg-brand-blue/90 shadow-brand-blue/20 h-14 w-full text-lg font-bold shadow-lg">
                    Заявете оферта
                  </Button>
                </ContactDialog>
              </div>

              <div className="text-muted-foreground flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="bg-brand-green size-2 animate-pulse rounded-full" />
                  Изработка по Ваши размери
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-brand-green size-2 animate-pulse rounded-full" />
                  Доставка и монтаж навсякъде
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t pt-12">
            <div className="mb-12 flex items-end justify-between">
              <div className="space-y-2">
                <h2 className="font-heading text-brand-blue text-3xl font-bold">
                  Подобни проекти
                </h2>
                <p className="text-muted-foreground">
                  Разгледайте още реализации от категория{" "}
                  <span className="font-bold">{product.category}</span>
                </p>
              </div>
              <Button variant="outline" asChild className="hidden md:flex">
                <Link href={`/products?cat=${product.category}`}>
                  Вижте всички
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {relatedProducts.map((p) => (
                <div
                  key={p._id}
                  className="w-full max-w-[350px] md:w-[calc(50%-1rem)] md:max-w-none lg:w-[calc(25%-1.5rem)]"
                >
                  <ProductCard
                    id={p._id}
                    name={p.name}
                    category={p.category}
                    imageUrl={p.imageUrl ?? undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
