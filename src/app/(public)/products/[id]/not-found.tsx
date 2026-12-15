import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="font-heading text-brand-blue mb-4 text-4xl font-bold">
        Продуктът не е намерен
      </h1>
      <p className="text-muted-foreground mb-8">
        Съжаляваме, но търсеният от Вас продукт не съществува или е бил
        премахнат.
      </p>
      <Button asChild>
        <Link href="/products">Към всички продукти</Link>
      </Button>
    </div>
  );
}
