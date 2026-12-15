import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE } from "./constants";
import { createSession, isValidSession } from "./session";

const sha256 = (text: string) => createHash("sha256").update(text).digest();

export function checkPassword(password: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof password !== "string") return false;
  return timingSafeEqual(sha256(password), sha256(expected));
}

/** Returns false when the server lacks the settings to start a session. */
export async function setSession(): Promise<boolean> {
  const session = await createSession();
  if (!session) return false;

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, session.token, {
    expires: session.expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  return true;
}

export async function getSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return isValidSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
