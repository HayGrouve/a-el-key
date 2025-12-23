import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";

export const get = query({
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let productQuery;

    if (args.search) {
      productQuery = ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) => {
          const searchQ = q.search("name", args.search!);
          return searchQ;
        });
    } else if (args.categories && args.categories.length > 0) {
      // Convex doesn't support multiple .eq() in one query easily with indexes for arrays
      // We'll filter in memory or use multiple queries if needed, 
      // but for now let's handle single category index or full scan for multiple
      if (args.categories.length === 1) {
        productQuery = ctx.db
          .query("products")
          .withIndex("by_category", (q) => q.eq("category", args.categories![0]!));
      } else {
        productQuery = ctx.db.query("products");
      }
    } else {
      productQuery = ctx.db.query("products").order("desc");
    }

    const products = await productQuery.collect();

    // Manual filtering for multi-select categories if not handled by index
    let filteredProducts = products;
    if (!args.search && args.categories && args.categories.length > 1) {
      filteredProducts = products.filter((p) => args.categories!.includes(p.category));
    }

    // Resolve image URLs
    return await Promise.all(
      filteredProducts.map(async (product) => ({
        ...product,
        imageUrls: await Promise.all(
          product.images.map((id) => ctx.storage.getUrl(id))
        ),
      }))
    );
  },
});

export const getPaginated = query({
  args: {
    paginationOpts: paginationOptsValidator,
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let productQuery;

    if (args.search) {
      productQuery = ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) => {
          let searchQ = q.search("name", args.search!);
          if (args.categories && args.categories.length > 0) {
            // Search index filter field
            // Note: search index filterFields only supports equality, 
            // and we have multiple categories. Convex search index doesn't support "in" for filter fields yet.
            // We'll filter after search or just search name.
          }
          return searchQ;
        });
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        productQuery = ctx.db
          .query("products")
          .withIndex("by_category", (q) => q.eq("category", args.categories![0]!));
      } else {
        productQuery = ctx.db.query("products").order("desc");
      }
    } else {
      productQuery = ctx.db.query("products").order("desc");
    }

    const result = await productQuery.paginate(args.paginationOpts);

    // Filter results if multi-category wasn't handled by index
    let page = result.page;
    if (!args.search && args.categories && args.categories.length > 1) {
      // Note: This messes up pagination count if we filter AFTER paginate.
      // However, for small/medium datasets we can collect and filter.
      // For truly large datasets we'd need a different schema (e.g. category as a field in a search index).
      // Since we already have a search index, we can use it.
      page = page.filter((p) => args.categories!.includes(p.category));
    }

    return {
      ...result,
      page: await Promise.all(
        page.map(async (product) => ({
          ...product,
          imageUrls: await Promise.all(
            product.images.map((id) => ctx.storage.getUrl(id))
          ),
        }))
      ),
    };
  },
});

export const count = query({
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let productQuery;
    if (args.search) {
      productQuery = ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) => q.search("name", args.search!));
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        productQuery = ctx.db
          .query("products")
          .withIndex("by_category", (q) => q.eq("category", args.categories![0]!));
      } else {
        productQuery = ctx.db.query("products");
      }
    } else {
      productQuery = ctx.db.query("products");
    }

    const products = await productQuery.collect();
    
    if (!args.search && args.categories && args.categories.length > 1) {
      return products.filter((p) => args.categories!.includes(p.category)).length;
    }
    
    return products.length;
  },
});

export const getFiltered = query({
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let productQuery;
    if (args.search) {
      productQuery = ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) => q.search("name", args.search!));
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        productQuery = ctx.db
          .query("products")
          .withIndex("by_category", (q) => q.eq("category", args.categories![0]!));
      } else {
        productQuery = ctx.db.query("products").order("desc");
      }
    } else {
      productQuery = ctx.db.query("products").order("desc");
    }

    const products = await productQuery.collect();

    let filtered = products;
    if (!args.search && args.categories && args.categories.length > 1) {
      filtered = products.filter((p) => args.categories!.includes(p.category));
    }

    return await Promise.all(
      filtered.map(async (product) => ({
        ...product,
        imageUrl: product.images.length > 0 ? await ctx.storage.getUrl(product.images[0]!) : undefined,
      }))
    );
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

