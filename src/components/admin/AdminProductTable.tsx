"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  Search,
  Plus,
  Image as ImageIcon,
} from "lucide-react";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { ConvexError } from "convex/values";
import { ProductDialog } from "./ProductDialog";
import { FURNITURE_CATEGORIES, MAX_FEATURED_PRODUCTS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Doc } from "../../../convex/_generated/dataModel";
import Link from "next/link";

interface AdminProductTableProps {
  editingProduct: Doc<"products"> | null;
  setEditingProduct: (product: Doc<"products"> | null) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
}

export function AdminProductTable({
  editingProduct,
  setEditingProduct,
  isDialogOpen,
  setIsDialogOpen,
}: AdminProductTableProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [productToDelete, setProductToDelete] =
    useState<Doc<"products"> | null>(null);

  const products = useQuery(api.products.get, {
    search: search || undefined,
    categories: selectedCategory === "all" ? undefined : [selectedCategory],
  });

  const updateProduct = useMutation(api.products.update);
  const deleteProduct = useMutation(api.products.remove);
  const stats = useQuery(api.products.getStats);

  const handleToggleFeatured = async (product: Doc<"products">) => {
    // If we are trying to FEATURE a product, check the limit first
    if (!product.isFeatured) {
      const featuredCount = stats?.featured ?? 0;
      if (featuredCount >= MAX_FEATURED_PRODUCTS) {
        toast.error(
          `Максималният брой препоръчани продукти е ${MAX_FEATURED_PRODUCTS}. Моля, премахнете някой от тях, преди да добавите нов.`,
        );
        return;
      }
    }

    try {
      await updateProduct({
        id: product._id,
        isFeatured: !product.isFeatured,
      });
      toast.success(
        product.isFeatured
          ? "Продуктът вече не е препоръчан."
          : "Продуктът беше добавен в препоръчани.",
      );
    } catch (error) {
      console.error(error);
      let errorMessage = "Възникна грешка при промяна на статуса.";

      if (
        error instanceof ConvexError ||
        (error &&
          typeof error === "object" &&
          "data" in error &&
          typeof error.data === "string")
      ) {
        errorMessage = (error as { data: string }).data;
      } else if (error instanceof Error) {
        // Fallback for non-Convex errors, but we want to avoid the full string if possible
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  };

  const handleDelete = async () => {
    if (!productToDelete) return;
    try {
      await deleteProduct({ id: productToDelete._id });
      toast.success("Продуктът беше изтрит успешно.");
      setProductToDelete(null);
    } catch (error) {
      console.error(error);
      toast.error("Възникна грешка при изтриването.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex w-full flex-1 gap-2">
          <div className="relative max-w-sm flex-1">
            <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
            <Input
              placeholder="Търсене по име..."
              className="pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus:ring-ring flex h-10 w-[180px] rounded-md border px-3 py-2 text-sm focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Всички категории</option>
            {FURNITURE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <Button
          onClick={() => {
            setEditingProduct(null);
            setIsDialogOpen(true);
          }}
          className="w-full md:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Добави продукт
        </Button>
      </div>

      {/* Desktop Table */}
      <div className="hidden rounded-md border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Снимка</TableHead>
              <TableHead>Име</TableHead>
              <TableHead>Категория</TableHead>
              <TableHead>ID</TableHead>
              <TableHead className="w-[100px]">Препоръчан</TableHead>
              <TableHead className="w-[80px] text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products === undefined ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center">
                  Зареждане...
                </TableCell>
              </TableRow>
            ) : products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center">
                  Няма намерени продукти.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product._id}>
                  <TableCell>
                    <div className="relative h-12 w-12 overflow-hidden rounded-md border">
                      {product.imageUrls?.[0] ? (
                        <Image
                          src={product.imageUrls[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="bg-muted flex h-full items-center justify-center">
                          <ImageIcon className="text-muted-foreground h-4 w-4" />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    <Link
                      href={`/products/${product._id}`}
                      target="_blank"
                      className="hover:text-primary hover:underline"
                    >
                      {product.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{product.category}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">
                    {product._id.toString().slice(-6)}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={product.isFeatured}
                      onCheckedChange={() => handleToggleFeatured(product)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Действия</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() => {
                            setEditingProduct(product);
                            setIsDialogOpen(true);
                          }}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Редактиране
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setProductToDelete(product)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Изтриване
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {products === undefined ? (
          <div className="py-10 text-center">Зареждане...</div>
        ) : products.length === 0 ? (
          <div className="py-10 text-center">Няма намерени продукти.</div>
        ) : (
          products.map((product) => (
            <Card key={product._id}>
              <CardContent className="flex gap-4 p-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                  {product.imageUrls?.[0] ? (
                    <Image
                      src={product.imageUrls[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="bg-muted flex h-full items-center justify-center">
                      <ImageIcon className="text-muted-foreground h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between">
                    <Link
                      href={`/products/${product._id}`}
                      target="_blank"
                      className="min-w-0 flex-1"
                    >
                      <h3 className="hover:text-primary truncate pr-2 font-bold hover:underline">
                        {product.name}
                      </h3>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="-mt-1 -mr-2 h-8 w-8 p-0"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setEditingProduct(product);
                            setIsDialogOpen(true);
                          }}
                        >
                          Редактиране
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setProductToDelete(product)}
                        >
                          Изтриване
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      {product.category}
                    </Badge>
                    <span className="text-muted-foreground font-mono text-[10px]">
                      #{product._id.toString().slice(-6)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Препоръчан:</span>
                      <Switch
                        checked={product.isFeatured}
                        onCheckedChange={() => handleToggleFeatured(product)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <ProductDialog
        product={editingProduct}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      <AlertDialog
        open={!!productToDelete}
        onOpenChange={(open) => !open && setProductToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Сигурни ли сте?</AlertDialogTitle>
            <AlertDialogDescription>
              Това действие ще изтрие продукта &quot;{productToDelete?.name}
              &quot; за постоянно. Снимките му също ще бъдат премахнати от
              сървъра.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отказ</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Изтрий
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
