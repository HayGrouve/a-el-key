import { LoginForm } from "./LoginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <div className="bg-muted/50 flex min-h-screen items-center justify-center px-4">
      <Suspense fallback={<div>Зареждане...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
