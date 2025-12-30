"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <h1 className="text-9xl font-extrabold text-brand-blue/10 animate-pulse">404</h1>
      </div>
      <h2 className="mb-4 text-3xl font-heading font-bold text-brand-blue md:text-4xl">
        Страницата не е намерена
      </h2>
      <p className="mb-10 max-w-md text-lg text-muted-foreground">
        Съжаляваме, но страницата, която търсите, не съществува или е била преместена.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button asChild className="bg-brand-blue hover:bg-brand-blue/90 h-12 px-6">
          <Link href="/">
            <Home className="mr-2 size-4" />
            Към началната страница
          </Link>
        </Button>
        <Button variant="outline" onClick={() => window.history.back()} className="h-12 px-6 border-brand-blue text-brand-blue">
          <ArrowLeft className="mr-2 size-4" />
          Назад
        </Button>
      </div>
    </div>
  );
}

