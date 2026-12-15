import { v, ConvexError } from "convex/values";
import { mutation, query, type QueryCtx } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { requireAdminSecret } from "./lib/adminSecret";
import { checkProductFields } from "./lib/productRules";
import { searchProducts } from "./lib/productSearch";

const filterArgs = {
  categories: v.optional(v.array(v.string())),
  search: v.optional(v.string()),
};

async function findProducts(
  ctx: QueryCtx,
  { categories = [], search = "" }: { categories?: string[]; search?: string },
) {
  const searching = search.trim() !== "";

  if (!searching && categories.length === 1) {
    return await ctx.db
      .query("products")
      .withIndex("by_category", (q) => q.eq("category", categories[0]!))
      .collect();
  }

  const all = await ctx.db.query("products").order("desc").collect();
  const inCategories =
    categories.length > 0
      ? all.filter((p) => categories.includes(p.category))
      : all;
  return searching ? searchProducts(inCategories, search) : inCategories;
}

export const get = query({
  args: filterArgs,
  handler: async (ctx, args) => {
    const products = await findProducts(ctx, args);

    return await Promise.all(
      products.map(async (product) => ({
        ...product,
        imageUrls: await Promise.all(
          product.images.map((id) => ctx.storage.getUrl(id)),
        ),
      })),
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
        .withSearchIndex("search_name_description", (q) =>
          q.search("name", args.search!),
        );
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        productQuery = ctx.db
          .query("products")
          .withIndex("by_category", (q) =>
            q.eq("category", args.categories![0] as string),
          );
      } else {
        productQuery = ctx.db.query("products").order("desc");
      }
    } else {
      productQuery = ctx.db.query("products").order("desc");
    }

    const result = await productQuery.paginate(args.paginationOpts);

    let page = result.page;
    if (!args.search && args.categories && args.categories.length > 1) {
      page = page.filter((p) => args.categories!.includes(p.category));
    }

    return {
      ...result,
      page: await Promise.all(
        page.map(async (product) => ({
          ...product,
          imageUrls: await Promise.all(
            product.images.map((id) => ctx.storage.getUrl(id)),
          ),
        })),
      ),
    };
  },
});

export const count = query({
  args: filterArgs,
  handler: async (ctx, args) => (await findProducts(ctx, args)).length,
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const allProducts = await ctx.db.query("products").collect();
    const featuredProducts = allProducts.filter((p) => p.isFeatured);
    const lastProduct = await ctx.db.query("products").order("desc").first();

    let lastProductWithUrls = null;
    if (lastProduct) {
      lastProductWithUrls = {
        ...lastProduct,
        imageUrls: await Promise.all(
          lastProduct.images.map((id) => ctx.storage.getUrl(id)),
        ),
      };
    }

    return {
      total: allProducts.length,
      featured: featuredProducts.length,
      lastAdded: lastProductWithUrls,
    };
  },
});

export const getFiltered = query({
  args: filterArgs,
  handler: async (ctx, args) => {
    const products = await findProducts(ctx, args);

    return await Promise.all(
      products.map(async (product) => ({
        ...product,
        imageUrl:
          product.images.length > 0
            ? await ctx.storage.getUrl(product.images[0] as string)
            : undefined,
      })),
    );
  },
});

export const getFeatured = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db
      .query("products")
      .withIndex("by_featured", (q) => q.eq("isFeatured", true))
      .collect();

    return await Promise.all(
      products.map(async (product) => ({
        ...product,
        imageUrl:
          product.images.length > 0
            ? await ctx.storage.getUrl(product.images[0] as string)
            : undefined,
      })),
    );
  },
});

export const getById = query({
  // Any text, because it comes from the address of a page.
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const id = ctx.db.normalizeId("products", args.id);
    const product = id && (await ctx.db.get(id));
    if (!product) return null;

    return {
      ...product,
      imageUrls: await Promise.all(
        product.images.map((id) => ctx.storage.getUrl(id)),
      ),
    };
  },
});

export const getRelated = query({
  args: {
    category: v.string(),
    currentProductId: v.id("products"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 4;

    const related = await ctx.db
      .query("products")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .collect();

    const filteredRelated = related
      .filter((p) => p._id !== args.currentProductId)
      .slice(0, limit);

    if (filteredRelated.length < limit) {
      const featured = await ctx.db
        .query("products")
        .withIndex("by_featured", (q) => q.eq("isFeatured", true))
        .collect();

      const existingIds = new Set(filteredRelated.map((p) => p._id));
      existingIds.add(args.currentProductId);

      for (const p of featured) {
        if (filteredRelated.length >= limit) break;
        if (!existingIds.has(p._id)) {
          filteredRelated.push(p);
          existingIds.add(p._id);
        }
      }
    }

    if (filteredRelated.length < limit) {
      const allProducts = await ctx.db
        .query("products")
        .order("desc")
        .take(limit + 1);
      const existingIds = new Set(filteredRelated.map((p) => p._id));
      existingIds.add(args.currentProductId);

      for (const p of allProducts) {
        if (filteredRelated.length >= limit) break;
        if (!existingIds.has(p._id)) {
          filteredRelated.push(p);
          existingIds.add(p._id);
        }
      }
    }

    return await Promise.all(
      filteredRelated.map(async (product) => ({
        ...product,
        imageUrl:
          product.images.length > 0
            ? await ctx.storage.getUrl(product.images[0] as string)
            : undefined,
      })),
    );
  },
});

export const getImageUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});

export const getImageUrls = query({
  args: { storageIds: v.array(v.id("_storage")) },
  handler: async (ctx, args) => {
    return await Promise.all(
      args.storageIds.map((id) => ctx.storage.getUrl(id)),
    );
  },
});

export const create = mutation({
  args: {
    adminToken: v.string(),
    name: v.string(),
    description: v.string(),
    category: v.string(),
    images: v.array(v.id("_storage")),
    isFeatured: v.boolean(),
  },
  handler: async (ctx, { adminToken, ...product }) => {
    requireAdminSecret(adminToken);
    await checkProductFields(ctx, product, null);

    return await ctx.db.insert("products", {
      ...product,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    adminToken: v.string(),
    id: v.id("products"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    images: v.optional(v.array(v.id("_storage"))),
    isFeatured: v.optional(v.boolean()),
  },
  handler: async (ctx, { adminToken, id, ...fields }) => {
    requireAdminSecret(adminToken);

    const saved = await ctx.db.get(id);
    if (!saved) {
      throw new ConvexError("Продуктът вече не съществува.");
    }
    await checkProductFields(ctx, fields, saved);

    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { adminToken: v.string(), id: v.id("products") },
  handler: async (ctx, args) => {
    requireAdminSecret(args.adminToken);

    const product = await ctx.db.get(args.id);
    if (!product) return;

    await ctx.db.delete(args.id);

    // Photos that another product also shows stay.
    const remaining = await ctx.db.query("products").collect();
    const inUse = new Set(remaining.flatMap((other) => other.images));
    for (const imageId of product.images) {
      if (inUse.has(imageId)) continue;
      // Deleting a file that is already gone throws, and would keep the
      // product in the catalogue for good.
      if (await ctx.db.system.get(imageId)) await ctx.storage.delete(imageId);
    }
  },
});

export const generateUploadUrl = mutation({
  args: { adminToken: v.string() },
  handler: async (ctx, args) => {
    requireAdminSecret(args.adminToken);
    return await ctx.storage.generateUploadUrl();
  },
});
