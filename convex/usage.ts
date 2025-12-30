import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getDailyUsage = query({
  args: {},
  handler: async (ctx) => {
    const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
    
    const usage = await ctx.db
      .query("ai_usage")
      .withIndex("by_timestamp", (q) => q.gt("timestamp", twentyFourHoursAgo))
      .collect();

    return usage.length;
  },
});

export const recordUsage = mutation({
  args: { label: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("ai_usage", {
      timestamp: Date.now(),
      userEmail: args.label,
    });
  },
});
