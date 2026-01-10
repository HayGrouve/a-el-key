"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { useRouter } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ContactDialog } from "@/components/products/ContactDialog";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailSkeleton } from "@/components/products/ProductDetailSkeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ChevronRight, Home, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { Id } from "../../../../../convex/_generated/dataModel";
import { useEffect } from "react";

interface ProductDetailClientProps {
  productId: Id<"products">;
}

export function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const router = useRouter();

  const product = useQuery(api.products.getById, { id: productId });
  const relatedProducts = useQuery(
    api.products.getRelated,
    product ? { category: product.category, currentProductId: productId } : "skip"
  );

  // Smooth scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [productId]);

  if (product === undefined) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-heading font-bold text-brand-blue mb-4">
          Продуктът не е намерен
        </h1>
        <p className="text-muted-foreground mb-8">
          Съжаляваме, но търсеният от Вас продукт не съществува или е бил премахнат.
        </p>
        <Button asChild>
          <Link href="/products">Към всички продукти</Link>
        </Button>
      </div>
    );
  }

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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap pb-2">
            <Link href="/" className="hover:text-brand-blue flex items-center gap-1 transition-colors">
              <Home className="size-4" />
              Начало
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/products" className="hover:text-brand-blue transition-colors">
              Продукти
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-brand-blue font-bold max-w-[200px] truncate">
              {product.name}
            </span>
          </nav>
          
          <Button
            variant="ghost"
            onClick={handleBack}
            className="w-fit gap-2 text-muted-foreground hover:text-brand-blue"
          >
            <ArrowLeft className="size-4" />
            Назад към резултатите
          </Button>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <ProductGallery images={product.imageUrls.filter((url): url is string => url !== null)} name={product.name} />
          </div>

          <div className="flex flex-col space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="space-y-4">
              <Badge className="bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 border-none px-3 py-1 text-sm font-bold">
                {product.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-blue leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Проект по поръчка</span>
                <span>•</span>
                <span>ID: {product._id.toString().slice(-6)}</span>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h3 className="text-xl font-bold text-foreground mb-4">Описание на проекта</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-lg">
                {product.description}
              </p>
            </div>

            <div className="pt-8 border-t space-y-6">
              <div className="bg-brand-blue/5 p-6 rounded-2xl space-y-4 border border-brand-blue/10">
                <h4 className="font-bold text-brand-blue flex items-center gap-2">
                  <MessageCircle className="size-5" />
                  Харесва ли Ви този проект?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Можем да изработим подобен дизайн, съобразен с Вашите размери и предпочитания. Заявете безплатна консултация и оферта.
                </p>
                <ContactDialog productName={product.name} productId={product._id}>
                  <Button className="w-full h-14 bg-brand-blue hover:bg-brand-blue/90 text-lg font-bold shadow-lg shadow-brand-blue/20">
                    Заявете оферта
                  </Button>
                </ContactDialog>
              </div>

              <div className="flex items-center gap-6 justify-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-brand-green rounded-full animate-pulse" />
                  Изработка по Ваши размери
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-brand-green rounded-full animate-pulse" />
                  Доставка и монтаж навсякъде
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t">
            <div className="flex items-end justify-between mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-heading font-bold text-brand-blue">
                  Подобни проекти
                </h2>
                <p className="text-muted-foreground">
                  Разгледайте още реализации от категория <span className="font-bold">{product.category}</span>
                </p>
              </div>
              <Button variant="outline" asChild className="hidden md:flex">
                <Link href={`/products?cat=${product.category}`}>Вижте всички</Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {relatedProducts.map((p) => (
                <div key={p._id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] max-w-[350px] md:max-w-none">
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

