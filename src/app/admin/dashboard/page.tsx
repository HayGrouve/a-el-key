import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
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
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              Добавете нови продукти от менюто
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Бързи действия</CardTitle>
          <CardDescription>Изберете какво искате да направите</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {/* We'll add real links here in future phases */}
          <div className="rounded-md border p-4 hover:bg-accent cursor-pointer transition-colors">
            Добавяне на продукт
          </div>
          <div className="rounded-md border p-4 hover:bg-accent cursor-pointer transition-colors">
            Преглед на категории
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
