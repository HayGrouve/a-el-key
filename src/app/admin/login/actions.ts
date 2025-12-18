"use server";

import { redirect } from "next/navigation";
import { checkPassword, setSession } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const password = formData.get("password") as string;
  const isValid = await checkPassword(password);

  if (isValid) {
    await setSession();
    redirect("/admin/dashboard");
  } else {
    redirect("/admin/login?error=true");
  }
}

