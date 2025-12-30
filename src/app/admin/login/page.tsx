import { LoginForm } from "./LoginForm";
import { Suspense } from "react";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const isAuthorized = await getSession();

  if (isAuthorized) {
    redirect("/admin/dashboard");
  }

  return (
    <div className="bg-muted/50 flex min-h-screen items-center justify-center px-4">
      <Suspense fallback={<div>Зареждане...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
