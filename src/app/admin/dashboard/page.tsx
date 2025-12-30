"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminProductTable } from "@/components/admin/AdminProductTable";
import { Package, Star, Clock, ExternalLink } from "lucide-react";
import type { Doc } from "../../../../convex/_generated/dataModel";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = useQuery(api.products.getStats);
  const [editingProduct, setEditingProduct] =
    useState<Doc<"products"> | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Табло</h2>
        <p className="text-muted-foreground">
          Добре дошли в управлението на вашия сайт.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Общо продукти</CardTitle>
            <Package className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.total ?? 0}</div>
            <p className="text-muted-foreground text-xs">
              Всички продукти в каталога
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Препоръчани</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.featured ?? 0}</div>
            <p className="text-muted-foreground text-xs">
              Показват се на началната страница
            </p>
          </CardContent>
        </Card>

        {stats?.lastAdded ? (
          <Link
            href={`/products/${stats.lastAdded._id}`}
            target="_blank"
            className="md:col-span-2"
          >
            <Card className="h-full cursor-pointer transition-colors hover:bg-accent/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Последно добавен
                </CardTitle>
                <div className="flex items-center gap-2">
                  <ExternalLink className="text-muted-foreground h-3 w-3" />
                  <Clock className="text-muted-foreground h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="truncate text-2xl font-bold">
                  {stats.lastAdded.name}
                </div>
                <p className="text-muted-foreground text-xs">
                  Кликнете, за да разгледате продукта
                </p>
              </CardContent>
            </Card>
          </Link>
        ) : (
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Последно добавен
              </CardTitle>
              <Clock className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="truncate text-2xl font-bold">Няма</div>
              <p className="text-muted-foreground text-xs">
                Име на последния добавен продукт
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold tracking-tight">
            Списък с продукти
          </h3>
        </div>
        <AdminProductTable
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
          isDialogOpen={isDialogOpen}
          setIsDialogOpen={setIsDialogOpen}
        />
      </div>
    </div>
  );
}
