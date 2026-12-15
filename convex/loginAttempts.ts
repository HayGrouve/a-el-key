import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { requireAdminSecret } from "./lib/adminSecret";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

/**
 * Counts one try of the admin password, before the password is checked.
 * Returns false when the address has used up its tries for now. `key` stands
 * for the address it comes from; the address itself is not stored.
 */
export const claim = mutation({
  args: { adminToken: v.string(), key: v.string() },
  handler: async (ctx, args) => {
    requireAdminSecret(args.adminToken);

    const now = Date.now();
    const saved = await ctx.db
      .query("login_attempts")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();

    if (!saved) {
      await ctx.db.insert("login_attempts", {
        key: args.key,
        count: 1,
        windowStart: now,
      });
      return true;
    }
    if (now - saved.windowStart >= WINDOW_MS) {
      await ctx.db.patch(saved._id, { count: 1, windowStart: now });
      return true;
    }
    if (saved.count >= MAX_ATTEMPTS) return false;

    await ctx.db.patch(saved._id, { count: saved.count + 1 });
    return true;
  },
});

/** The right password gives the address its tries back. */
export const reset = mutation({
  args: { adminToken: v.string(), key: v.string() },
  handler: async (ctx, args) => {
    requireAdminSecret(args.adminToken);

    const saved = await ctx.db
      .query("login_attempts")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .unique();
    if (saved) await ctx.db.patch(saved._id, { count: 0 });
  },
});
