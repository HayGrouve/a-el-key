import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
    name: v.string(),
    description: v.string(),
    category: v.string(),
    images: v.array(v.id("_storage")),
    isFeatured: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_category", ["category"])
    .index("by_featured", ["isFeatured"])
    .searchIndex("search_name_description", {
      searchField: "name",
      filterFields: ["category", "description"],
    }),
  ai_usage: defineTable({
    timestamp: v.number(),
    userEmail: v.string(),
  }).index("by_timestamp", ["timestamp"]),
  login_attempts: defineTable({
    key: v.string(),
    count: v.number(),
    windowStart: v.number(),
  }).index("by_key", ["key"]),
});
