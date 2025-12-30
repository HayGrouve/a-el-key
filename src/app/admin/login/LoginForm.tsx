"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { loginAction } from "./actions";

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  useEffect(() => {
    if (error === "true") {
      toast.error("Грешна парола. Моля, опитайте отново.", {
        id: "login-error",
      });
    }
  }, [error]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-center text-2xl">
          Вход за администратори
        </CardTitle>
        <CardDescription className="text-center">
          Въведете вашата парола, за да влезете в панела
        </CardDescription>
      </CardHeader>
      <form
        action={async (formData) => {
          setIsLoading(true);
          await loginAction(formData);
          setIsLoading(false);
        }}
        className="grid gap-4"
      >
        <CardContent>
          <div className="grid gap-2">
            <Label htmlFor="password">Парола</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Въведете парола"
              required
              disabled={isLoading}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Влизане..." : "Влез"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
