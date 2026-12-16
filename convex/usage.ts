import { v } from "convex/values";
import { internalMutation } from "./_generated/server";
import { DAILY_AI_LIMIT } from "../src/lib/constants";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Counts one paid AI call, unless the last 24 hours already hold the limit.
 * Checking and counting in one mutation keeps parallel calls within the limit.
 */
export const claimDailyUse = internalMutation({
  args: { label: v.string() },
  handler: async (ctx, args) => {
    const now = Date.now();
    const recent = await ctx.db
      .query("ai_usage")
      .withIndex("by_timestamp", (q) => q.gt("timestamp", now - DAY_MS))
      .take(DAILY_AI_LIMIT);

    if (recent.length >= DAILY_AI_LIMIT) return false;

    await ctx.db.insert("ai_usage", { timestamp: now, userEmail: args.label });
    return true;
  },
});
