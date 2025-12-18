import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
  args: {
    category: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.search) {
      return await ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) => {
          const searchQ = q.search("name", args.search!);
          if (args.category) {
            return searchQ.eq("category", args.category);
          }
          return searchQ;
        })
        .collect();
    }

    let productQuery = ctx.db.query("products");

    if (args.category) {
      return await productQuery
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .collect();
    }

    return await productQuery.order("desc").collect();
  },
});

export const getFeatured = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("products")
      .withIndex("by_featured", (q) => q.eq("isFeatured", true))
      .collect();
  },
});

export const getById = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    category: v.string(),
    images: v.array(v.id("_storage")),
    isFeatured: v.boolean(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("products", {
      ...args,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const update = mutation({
  args: {
    id: v.id("products"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    images: v.optional(v.array(v.id("_storage"))),
    isFeatured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...fields } = args;
    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    if (!product) return;

    // Delete associated images from storage
    for (const imageId of product.images) {
      await ctx.storage.delete(imageId);
    }

    await ctx.db.delete(args.id);
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

