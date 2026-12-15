import { SESSION_DURATION_DAYS } from "./constants";

// The admin session is a signed expiry date. This file uses Web Crypto only,
// because the middleware runs it too.

const MIN_SECRET_LENGTH = 32;
const TOKEN_FORMAT = /^(\d{13})\.([0-9a-f]{64})$/;

const encoder = new TextEncoder();

/** Null when a setting is missing: then no session is made or accepted. */
async function sessionKey(): Promise<CryptoKey | null> {
  const secret = process.env.SESSION_SECRET;
  const password = process.env.ADMIN_PASSWORD;
  if (!secret || secret.length < MIN_SECRET_LENGTH || !password) return null;

  // With the password in the key, changing it ends every open session.
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(`${secret}\n${password}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

const signedText = (expiresAt: string) =>
  encoder.encode(`admin-session:${expiresAt}`);

export async function createSession(now = Date.now()) {
  const key = await sessionKey();
  if (!key) return null;

  const expiresAt = now + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000;
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    signedText(String(expiresAt)),
  );
  const hex = Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  return { token: `${expiresAt}.${hex}`, expires: new Date(expiresAt) };
}

export async function isValidSession(
  token: string | undefined,
  now = Date.now(),
): Promise<boolean> {
  const [, expiresAt, hex] = TOKEN_FORMAT.exec(token ?? "") ?? [];
  if (!expiresAt || !hex || Number(expiresAt) <= now) return false;

  const key = await sessionKey();
  if (!key) return false;

  const signature = Uint8Array.from(hex.match(/../g) ?? [], (pair) =>
    parseInt(pair, 16),
  );
  return crypto.subtle.verify("HMAC", key, signature, signedText(expiresAt));
}
