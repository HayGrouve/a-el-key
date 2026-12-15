"use server";

import { ConvexError } from "convex/values";
import { fetchAction, fetchMutation } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { getSession } from "@/lib/auth";

// Next.js hides the text of errors thrown here from the browser, so refusals
// are returned as text instead.
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type ProductInput = Pick<
  Doc<"products">,
  "name" | "description" | "category" | "images" | "isFeatured"
>;

/**
 * Every action in this file runs through here: the session is checked first,
 * and only then is the secret for Convex handed over.
 */
async function asAdmin<T>(
  secretName: "ADMIN_API_SECRET" | "AI_SECRET_TOKEN",
  failure: string,
  work: (secret: string) => Promise<T>,
): Promise<ActionResult<T>> {
  if (!(await getSession())) {
    return {
      ok: false,
      error:
        "Сесията Ви е изтекла. Влезте отново в нов раздел на браузъра и опитайте пак.",
    };
  }

  const secret = process.env[secretName];
  if (!secret) {
    console.error(`${secretName} is not set on the server`);
    return { ok: false, error: failure };
  }

  try {
    return { ok: true, data: await work(secret) };
  } catch (error) {
    if (error instanceof ConvexError && typeof error.data === "string") {
      return { ok: false, error: error.data };
    }
    console.error(error);
    return { ok: false, error: failure };
  }
}

export async function createProductAction(product: ProductInput) {
  return asAdmin(
    "ADMIN_API_SECRET",
    "Възникна грешка при запазването.",
    (adminToken) =>
      fetchMutation(api.products.create, { ...product, adminToken }),
  );
}

export async function updateProductAction(
  id: Id<"products">,
  fields: Partial<ProductInput>,
) {
  return asAdmin(
    "ADMIN_API_SECRET",
    "Възникна грешка при запазването.",
    (adminToken) =>
      fetchMutation(api.products.update, { ...fields, id, adminToken }),
  );
}

export async function removeProductAction(id: Id<"products">) {
  return asAdmin(
    "ADMIN_API_SECRET",
    "Възникна грешка при изтриването.",
    (adminToken) => fetchMutation(api.products.remove, { id, adminToken }),
  );
}

export async function createUploadUrlAction() {
  return asAdmin(
    "ADMIN_API_SECRET",
    "Възникна грешка при качването на снимките.",
    (adminToken) =>
      fetchMutation(api.products.generateUploadUrl, { adminToken }),
  );
}

export async function generateProductInfoAction(storageId: Id<"_storage">) {
  return asAdmin(
    "AI_SECRET_TOKEN",
    "Неуспешно генериране с AI. Проверете връзката или API ключа.",
    (adminToken) =>
      fetchAction(api.ai.generateProductInfo, { storageId, adminToken }),
  );
}
