import { v, ConvexError } from "convex/values";
import { mutation, query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";

export const get = query({
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let products;

    if (args.search && args.search.trim() !== "") {
      const searchTerm = args.search.trim().toLowerCase();

      const nameResults = await ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) =>
          q.search("name", searchTerm),
        )
        .collect();

      const allProducts = await ctx.db.query("products").collect();
      const idResults = allProducts.filter((p) => {
        const fullId = p._id.toString().toLowerCase();
        return fullId.endsWith(searchTerm) || fullId.includes(searchTerm);
      });

      const combined = [...nameResults];
      idResults.forEach((p) => {
        if (!combined.some((c) => c._id === p._id)) {
          combined.push(p);
        }
      });
      products = combined;
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        products = await ctx.db
          .query("products")
          .withIndex("by_category", (q) =>
            q.eq("category", args.categories![0] as string),
          )
          .collect();
      } else {
        products = await ctx.db.query("products").order("desc").collect();
      }
    } else {
      products = await ctx.db.query("products").order("desc").collect();
    }

    let filtered = products;
    if (
      (!args.search || args.search.trim() === "") &&
      args.categories &&
      args.categories.length > 1
    ) {
      filtered = products.filter((p) => args.categories!.includes(p.category));
    } else if (args.search && args.categories && args.categories.length > 0) {
      filtered = products.filter((p) => args.categories!.includes(p.category));
    }

    return await Promise.all(
      filtered.map(async (product) => ({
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
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let products;

    if (args.search && args.search.trim() !== "") {
      const searchTerm = args.search.trim().toLowerCase();

      const nameResults = await ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) =>
          q.search("name", searchTerm),
        )
        .collect();

      const allProducts = await ctx.db.query("products").collect();
      const idResults = allProducts.filter((p) => {
        const fullId = p._id.toString().toLowerCase();
        return fullId.endsWith(searchTerm) || fullId.includes(searchTerm);
      });

      const combined = [...nameResults];
      idResults.forEach((p) => {
        if (!combined.some((c) => c._id === p._id)) {
          combined.push(p);
        }
      });
      products = combined;
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        products = await ctx.db
          .query("products")
          .withIndex("by_category", (q) =>
            q.eq("category", args.categories![0] as string),
          )
          .collect();
      } else {
        products = await ctx.db.query("products").collect();
      }
    } else {
      products = await ctx.db.query("products").collect();
    }

    if (args.categories && args.categories.length > 0) {
      return products.filter((p) => args.categories!.includes(p.category))
        .length;
    }

    return products.length;
  },
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const allProducts = await ctx.db.query("products").collect();
    const featuredProducts = allProducts.filter((p) => p.isFeatured);
    const lastProduct = await ctx.db
      .query("products")
      .order("desc")
      .first();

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
  args: {
    categories: v.optional(v.array(v.string())),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let products;

    if (args.search && args.search.trim() !== "") {
      const searchTerm = args.search.trim().toLowerCase();

      const nameResults = await ctx.db
        .query("products")
        .withSearchIndex("search_name_description", (q) =>
          q.search("name", searchTerm),
        )
        .collect();

      const allProducts = await ctx.db.query("products").collect();
      const idResults = allProducts.filter((p) => {
        const fullId = p._id.toString().toLowerCase();
        return fullId.endsWith(searchTerm) || fullId.includes(searchTerm);
      });

      const combined = [...nameResults];
      idResults.forEach((p) => {
        if (!combined.some((c) => c._id === p._id)) {
          combined.push(p);
        }
      });
      products = combined;
    } else if (args.categories && args.categories.length > 0) {
      if (args.categories.length === 1) {
        products = await ctx.db
          .query("products")
          .withIndex("by_category", (q) =>
            q.eq("category", args.categories![0] as string),
          )
          .collect();
      } else {
        products = await ctx.db.query("products").order("desc").collect();
      }
    } else {
      products = await ctx.db.query("products").order("desc").collect();
    }

    let filtered = products;
    if (
      (!args.search || args.search.trim() === "") &&
      args.categories &&
      args.categories.length > 1
    ) {
      filtered = products.filter((p) => args.categories!.includes(p.category));
    } else if (args.search && args.categories && args.categories.length > 0) {
      filtered = products.filter((p) => args.categories!.includes(p.category));
    }

    return await Promise.all(
      filtered.map(async (product) => ({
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
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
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
    name: v.string(),
    description: v.string(),
    category: v.string(),
    images: v.array(v.id("_storage")),
    isFeatured: v.boolean(),
  },
  handler: async (ctx, args) => {
    if (args.isFeatured) {
      const featuredCount = await ctx.db
        .query("products")
        .withIndex("by_featured", (q) => q.eq("isFeatured", true))
        .collect();

      if (featuredCount.length >= 8) {
        throw new ConvexError(
          "Максималният брой препоръчани продукти е 8. Моля, премахнете някой от тях, преди да добавите нов.",
        );
      }
    }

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

    if (fields.isFeatured === true) {
      const currentProduct = await ctx.db.get(id);
      if (currentProduct && !currentProduct.isFeatured) {
        const featuredCount = await ctx.db
          .query("products")
          .withIndex("by_featured", (q) => q.eq("isFeatured", true))
          .collect();

        if (featuredCount.length >= 8) {
          throw new ConvexError(
            "Максималният брой препоръчани продукти е 8. Моля, премахнете някой от тях, преди да добавите нов.",
          );
        }
      }
    }

    await ctx.db.patch(id, fields);
  },
});

export const remove = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    if (!product) return;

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

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const mockProducts = [
      {
        name: "Модерна Кухня 'Антрацит'",
        description:
          "Луксозна кухня с механизми за плавно затваряне и вградени уреди. Изработена от висококачествен МДФ с матово покритие.",
        category: "Кухни",
        isFeatured: true,
      },
      {
        name: "Гардероб с плъзгащи врати",
        description:
          "Просторен гардероб с огледални врати и вътрешно LED осветление. Перфектно решение за малки спални.",
        category: "Гардероби",
        isFeatured: false,
      },
      {
        name: "Детско легло 'Облаче'",
        description:
          "Безопасно и удобно легло за Вашето дете, изработено от качествени материали с екологични бои на водна основа.",
        category: "Детски стаи",
        isFeatured: true,
      },
      {
        name: "Секция за всекидневна 'Минимализъм'",
        description:
          "Модерна ТВ секция с отворени рафтове и шкафове с 'push' отваряне. Минималистичен дизайн в бяло и дъб.",
        category: "Всекидневни",
        isFeatured: false,
      },
      {
        name: "Офис бюро 'Прогрес'",
        description:
          "Ергономично бюро с голяма работна площ и вграден органайзер за кабели. Подходящо за домашния офис.",
        category: "Офиси",
        isFeatured: false,
      },
      {
        name: "Антре 'Добре дошли'",
        description:
          "Компактно портманто с шкаф за обувки, закачалки и голямо огледало. Функционалност за всяко предверие.",
        category: "Антрета",
        isFeatured: true,
      },
      {
        name: "Маса за хранене 'Рустик'",
        description:
          "Модерна маса за хранене, подходяща за 6-8 души. Ръчна изработка, подчертаваща естествената красота на дървесния декор.",
        category: "Други",
        isFeatured: false,
      },
      {
        name: "Спалня 'Елеганс'",
        description:
          "Тапицирана спалня с висока табла и подматрачна рамка с механизъм за съхранение. Комфорт и стил.",
        category: "Спални",
        isFeatured: true,
      },
    ];

    for (const product of mockProducts) {
      await ctx.db.insert("products", {
        ...product,
        images: [],
        createdAt: Date.now(),
      });
    }
    return "Successfully seeded 8 products!";
  },
});
