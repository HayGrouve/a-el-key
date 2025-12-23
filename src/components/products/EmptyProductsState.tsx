"use client";

import { SearchX, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyProductsStateProps {
  onClearFilters: () => void;
}

export function EmptyProductsState({ onClearFilters }: EmptyProductsStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-muted/20 rounded-2xl border-2 border-dashed border-muted">
      <div className="bg-muted p-4 rounded-full mb-6">
        <SearchX className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-2xl font-heading font-bold text-brand-blue mb-2">
        Няма намерени продукти
      </h3>
      <p className="text-muted-foreground max-w-md mb-8">
        Не можахме да намерим продукти, отговарящи на вашите критерии. Опитайте да промените търсенето или да изчистите филтрите.
      </p>
      <Button
        onClick={onClearFilters}
        className="bg-brand-blue hover:bg-brand-blue/90 font-bold gap-2"
      >
        <RotateCcw className="h-4 w-4" />
        Изчисти филтрите
      </Button>
    </div>
  );
}

