import { convexTest } from "convex-test";
import { vi } from "vitest";
import schema from "../convex/schema";

declare global {
  interface ImportMeta {
    // Filled in by Vitest.
    glob(patterns: string[]): Record<string, () => Promise<unknown>>;
  }
}

export const ADMIN_SECRET = "test-admin-secret-test-admin-secret";

export const modules = import.meta.glob([
  "../convex/**/*.ts",
  "../convex/_generated/*.js",
  "!../convex/**/*.d.ts",
]);

export function setup() {
  vi.stubEnv("ADMIN_API_SECRET", ADMIN_SECRET);
  const t = convexTest(schema, modules);

  /** Stores a file the way Convex does, with its type and size on record. */
  const storeFile = (contentType = "image/jpeg", size?: number) =>
    t.run(async (ctx) => {
      const id = await ctx.storage.store(new Blob(["x"]));
      // convex-test does not record the type, the real backend does.
      await ctx.db.patch(
        id as never,
        {
          contentType,
          ...(size === undefined ? {} : { size }),
        } as never,
      );
      return id;
    });

  return { t, storeFile };
}
