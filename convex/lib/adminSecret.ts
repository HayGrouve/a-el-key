import { ConvexError } from "convex/values";

const MIN_SECRET_LENGTH = 32;

/** Compares without stopping at the first difference. No secret set: no match. */
export function secretMatches(given: string, expected: string | undefined) {
  if (!expected || given.length !== expected.length) return false;

  let difference = 0;
  for (let i = 0; i < expected.length; i++) {
    difference |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return difference === 0;
}

/**
 * The first line of every public function that changes products or files.
 *
 * Anyone can call a public Convex function, so only the site's server actions,
 * which check the admin session, know this secret. ADMIN_API_SECRET must hold
 * the same value in Convex and in Vercel. Missing or short: everyone is refused.
 */
export function requireAdminSecret(given: string) {
  const expected = process.env.ADMIN_API_SECRET;
  if (!expected || expected.length < MIN_SECRET_LENGTH) {
    console.error("ADMIN_API_SECRET is missing or too short: refusing writes");
  } else if (secretMatches(given, expected)) {
    return;
  }
  throw new ConvexError("Нямате достъп до тази операция.");
}
