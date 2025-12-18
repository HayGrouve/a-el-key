import { type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function AdminLayout({ children }: { children: ReactNode }) {
  async function logoutAction() {
    "use server";
    await logout();
    redirect("/admin/login");
  }

  return (
    <div className="bg-muted/30 min-h-screen">
      <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 border-b backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-foreground text-xl font-bold tracking-tight">
              Административен панел
            </h1>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/">Към сайта</Link>
            </Button>
            <form action={logoutAction}>
              <Button variant="outline" type="submit">
                Изход
              </Button>
            </form>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
