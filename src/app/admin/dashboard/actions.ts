"use server";

import { ConvexClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
import { getSession } from "@/lib/auth";
import type { Id } from "../../../../convex/_generated/dataModel";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
if (!convexUrl) {
  throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
}

const client = new ConvexClient(convexUrl);

export async function generateProductInfoAction(storageId: string) {
  // 1. Verify the Next.js session (The Cookie)
  const isAuthorized = await getSession();
  if (!isAuthorized) {
    throw new Error("Неоторизиран достъп");
  }

  // 2. Call Convex from the SERVER
  // The server can see the private AI_SECRET_TOKEN
  const serverToken = process.env.AI_SECRET_TOKEN;
  if (!serverToken) {
    throw new Error("AI_SECRET_TOKEN is not set on the server");
  }

  return await client.action(api.ai.generateProductInfo, {
    storageId: storageId as Id<"_storage">,
    adminToken: serverToken,
  });
}

