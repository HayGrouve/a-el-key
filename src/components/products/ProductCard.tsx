import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
  index?: number;
}

export function ProductCard({
  id,
  name,
  category,
  imageUrl,
  isPlaceholder,
  index = 0,
}: ProductCardProps) {
  return (
    <Card
      className={cn(
        "group border-muted/60 hover:border-brand-blue/30 animate-in fade-in slide-in-from-bottom-2 fill-mode-both flex h-full flex-col overflow-hidden shadow-sm transition-all duration-300 duration-700 ease-in-out will-change-[opacity,transform] hover:shadow-md",
        index > 0 && `delay-${(index * 100) % 1000}`,
      )}
    >
      {/* Image Container */}
      <Link
        href={`/products/${id}`}
        className="bg-muted relative block aspect-video overflow-hidden"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="bg-muted text-muted-foreground flex h-full items-center justify-center text-sm italic">
            Снимка скоро
          </div>
        )}
        <Badge className="text-brand-blue absolute top-3 left-3 z-10 border-none bg-white/90 shadow-sm hover:bg-white">
          {category}
        </Badge>
      </Link>

      <CardContent className="grow p-5">
        <Link href={`/products/${id}`} className="block">
          <h3 className="font-heading text-foreground group-hover:text-brand-blue line-clamp-1 text-xl font-bold transition-colors duration-300">
            {name}
          </h3>
        </Link>
        {isPlaceholder && (
          <p className="text-muted-foreground mt-2 text-xs italic">
            Примерен проект
          </p>
        )}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          variant="ghost"
          className="text-brand-blue hover:text-brand-blue group/btn h-auto p-0 font-bold hover:bg-transparent"
          asChild
        >
          <Link href={`/products/${id}`} className="flex items-center gap-2">
            Вижте детайли
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
