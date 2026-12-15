"use client";

import { useEffect, useTransition } from "react";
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
import { Loader2 } from "lucide-react";

const ERRORS: Record<string, string> = {
  true: "Грешна парола. Моля, опитайте отново.",
  limit: "Твърде много опити. Опитайте отново след 15 минути.",
  setup: "Входът не работи в момента. Опитайте отново след малко.",
};

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  useEffect(() => {
    const message = error && ERRORS[error];
    if (message) toast.error(message, { id: "login-error" });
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
        action={(formData) => {
          startTransition(async () => {
            await loginAction(formData);
          });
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
              disabled={isPending}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Влизане...
              </>
            ) : (
              "Влез"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
