"use server";

import { redirect } from "next/navigation";
import { checkPassword, setSession } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  if (!process.env.ADMIN_PASSWORD) {
    console.error("ADMIN_PASSWORD is not set: nobody can sign in");
    redirect("/admin/login?error=setup");
  }

  if (!checkPassword(formData.get("password"))) {
    redirect("/admin/login?error=true");
  }

  if (!(await setSession())) {
    console.error("SESSION_SECRET is missing or too short: nobody can sign in");
    redirect("/admin/login?error=setup");
  }

  redirect("/admin/dashboard");
}
