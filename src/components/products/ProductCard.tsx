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
        "overflow-hidden group flex flex-col h-full border-muted/60 hover:border-brand-blue/30 transition-all duration-300 shadow-sm hover:shadow-md animate-in fade-in slide-in-from-bottom-2 duration-700 ease-in-out fill-mode-both will-change-[opacity,transform]",
        index > 0 && `delay-${(index * 100) % 1000}`
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-muted text-muted-foreground italic text-sm">
            Снимка скоро
          </div>
        )}
        <Badge className="absolute top-3 left-3 bg-white/90 text-brand-blue hover:bg-white border-none shadow-sm">
          {category}
        </Badge>
      </div>

      <CardContent className="p-5 flex-grow">
        <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-brand-blue transition-colors duration-300 line-clamp-1">
          {name}
        </h3>
        {isPlaceholder && (
          <p className="text-xs text-muted-foreground mt-2 italic">
            Примерен проект
          </p>
        )}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          variant="ghost"
          className="p-0 h-auto font-bold text-brand-blue hover:text-brand-blue hover:bg-transparent group/btn"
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

