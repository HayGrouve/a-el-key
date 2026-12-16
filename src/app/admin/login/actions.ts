"use server";

import { createHash } from "node:crypto";
import { fetchMutation } from "convex/nextjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { api } from "../../../../convex/_generated/api";
import { checkPassword, setSession } from "@/lib/auth";

/** Stands for the visitor's address, which Vercel puts in x-real-ip. */
async function attemptKey() {
  const requestHeaders = await headers();
  const address =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for") ??
    "unknown";
  // One IPv6 customer has a whole /64 network, so only that part counts.
  const network =
    address.includes(":") && !address.includes(".")
      ? address.split("::")[0]!.split(":").slice(0, 4).join(":")
      : address;
  return createHash("sha256")
    .update(`${process.env.SESSION_SECRET}:${network}`)
    .digest("hex");
}

export async function loginAction(formData: FormData) {
  const adminToken = process.env.ADMIN_API_SECRET;
  if (!process.env.ADMIN_PASSWORD || !adminToken) {
    console.error("ADMIN_PASSWORD or ADMIN_API_SECRET is not set");
    redirect("/admin/login?error=setup");
  }

  const attempt = { adminToken, key: await attemptKey() };
  let mayTry: boolean | null = null;
  try {
    mayTry = await fetchMutation(api.loginAttempts.claim, attempt);
  } catch (error) {
    // Without a working counter nobody gets in, or guessing would be free.
    console.error("Login attempts could not be counted", error);
  }
  if (mayTry === null) redirect("/admin/login?error=setup");
  if (!mayTry) redirect("/admin/login?error=limit");

  if (!checkPassword(formData.get("password"))) {
    redirect("/admin/login?error=true");
  }

  if (!(await setSession())) {
    console.error("SESSION_SECRET is missing or too short: nobody can sign in");
    redirect("/admin/login?error=setup");
  }

  try {
    await fetchMutation(api.loginAttempts.reset, attempt);
  } catch (error) {
    console.error("Login attempts were not reset", error);
  }
  redirect("/admin/dashboard");
}
