"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-destructive/10 animate-bounce">
        <AlertTriangle className="h-12 w-12 text-destructive" />
      </div>
      <h2 className="mb-4 text-3xl font-heading font-bold text-brand-blue md:text-4xl">
        Възникна грешка
      </h2>
      <p className="mb-10 max-w-md text-lg text-muted-foreground">
        Извиняваме се за неудобството. Възникна неочаквана грешка при зареждането на тази страница.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button
          onClick={() => reset()}
          className="bg-brand-blue hover:bg-brand-blue/90 h-12 px-6"
        >
          <RefreshCcw className="mr-2 h-4 w-4" />
          Опитай отново
        </Button>
        <Button variant="outline" asChild className="h-12 px-6 border-brand-blue text-brand-blue">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Към началната страница
          </Link>
        </Button>
      </div>
    </div>
  );
}

