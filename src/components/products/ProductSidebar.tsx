"use client";

import { useState, useEffect } from "react";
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

  // Sync local search with prop
  useEffect(() => {
    setLocalSearch(search);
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
      <div className="flex justify-between items-center">
        <h3 className="font-heading font-bold text-lg text-brand-blue">Категории</h3>
        {selectedCategories.length > 0 && (
          <button
            onClick={() => onCategoriesChange([])}
            className="text-xs text-brand-blue hover:underline"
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
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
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
      <h3 className="font-heading font-bold text-lg text-brand-blue">Търсене</h3>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Търсете продукт..."
          className="pl-9"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 space-y-8 p-6 bg-muted/30 rounded-xl border border-muted">
          {searchSection}
          {categoriesSection}
          {(search || selectedCategories.length > 0) && (
            <Button
              variant="outline"
              className="w-full text-brand-blue border-brand-blue"
              onClick={clearAll}
            >
              Изчисти всички филтри
            </Button>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar (Trigger) */}
      <div className="lg:hidden flex items-center justify-between mb-6 p-4 bg-muted/30 rounded-lg border border-muted">
        <div className="text-sm text-muted-foreground">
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
              <DialogTitle className="text-left font-heading font-bold text-2xl text-brand-blue">
                Филтри
              </DialogTitle>
              <DialogDescription className="sr-only">
                Изберете категория или потърсете продукт
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-8 mt-4">
              {searchSection}
              {categoriesSection}
              <div className="flex flex-col gap-3 pt-4 border-t">
                <Button
                  className="w-full bg-brand-blue"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Вижте резултатите
                </Button>
                {(search || selectedCategories.length > 0) && (
                  <Button
                    variant="ghost"
                    className="w-full text-muted-foreground"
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

