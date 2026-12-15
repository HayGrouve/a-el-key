"use client";

import { useState, useEffect, useRef } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FURNITURE_CATEGORIES } from "@/lib/constants";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProductSidebarProps {
  search: string;
  selectedCategories: string[];
  onSearchChange: (value: string) => void;
  onCategoriesChange: (categories: string[]) => void;
  onClearAll: () => void;
}

export function ProductSidebar({
  search,
  selectedCategories,
  onSearchChange,
  onCategoriesChange,
  onClearAll,
}: ProductSidebarProps) {
  const [localSearch, setLocalSearch] = useState(search);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Sync local search with prop, but not over what is being typed: the results
  // of earlier letters arrive while later ones are entered.
  const isTyping = useRef(false);
  useEffect(() => {
    if (!isTyping.current) setLocalSearch(search);
  }, [search]);

  // Handle debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== search) {
        onSearchChange(localSearch);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange, search]);

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoriesChange([...selectedCategories, category]);
    }
  };

  const clearAll = () => {
    setLocalSearch("");
    onClearAll();
  };

  const categoriesSection = (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-brand-blue text-lg font-bold">
          Категории
        </h3>
        {selectedCategories.length > 0 && (
          <button
            onClick={() => onCategoriesChange([])}
            className="text-brand-blue text-xs hover:underline"
          >
            Изчисти
          </button>
        )}
      </div>
      <div className="space-y-2">
        {FURNITURE_CATEGORIES.map((category) => (
          <div key={category} className="flex items-center space-x-2">
            <Checkbox
              id={`cat-${category}`}
              checked={selectedCategories.includes(category)}
              onCheckedChange={() => toggleCategory(category)}
            />
            <Label
              htmlFor={`cat-${category}`}
              className="cursor-pointer text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {category}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );

  const searchSection = (
    <div className="space-y-3">
      <h3 className="font-heading text-brand-blue text-lg font-bold">
        Търсене
      </h3>
      <div className="relative">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
        <Input
          placeholder="Търсете продукт..."
          className="pl-9"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          onFocus={() => {
            isTyping.current = true;
          }}
          onBlur={() => {
            isTyping.current = false;
          }}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="bg-muted/30 border-muted sticky top-24 space-y-8 rounded-xl border p-6">
          {searchSection}
          {categoriesSection}
          {(search || selectedCategories.length > 0) && (
            <Button
              variant="outline"
              className="text-brand-blue border-brand-blue w-full"
              onClick={clearAll}
            >
              Изчисти всички филтри
            </Button>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar (Trigger) */}
      <div className="bg-muted/30 border-muted mb-6 flex items-center justify-between rounded-lg border p-4 lg:hidden">
        <div className="text-muted-foreground text-sm">
          {selectedCategories.length > 0 ? (
            <span>Филтрирани по {selectedCategories.length} категории</span>
          ) : (
            <span>Всички продукти</span>
          )}
        </div>
        <Dialog open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Филтри
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xs">
            <DialogHeader>
              <DialogTitle className="font-heading text-brand-blue text-left text-2xl font-bold">
                Филтри
              </DialogTitle>
              <DialogDescription className="sr-only">
                Изберете категория или потърсете продукт
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-8">
              {searchSection}
              {categoriesSection}
              <div className="flex flex-col gap-3 border-t pt-4">
                <Button
                  className="bg-brand-blue w-full"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Вижте резултатите
                </Button>
                {(search || selectedCategories.length > 0) && (
                  <Button
                    variant="ghost"
                    className="text-muted-foreground w-full"
                    onClick={clearAll}
                  >
                    Изчисти всички
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
