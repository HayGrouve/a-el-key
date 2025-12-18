import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, SESSION_DURATION_DAYS } from "./constants";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "andi123";

export async function checkPassword(password: string): Promise<boolean> {
  return password === ADMIN_PASSWORD;
}

export async function setSession() {
  const expires = new Date(
    Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000,
  );
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, "true", {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function getSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.has(ADMIN_SESSION_COOKIE);
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
