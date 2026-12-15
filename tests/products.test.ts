import { describe, expect, test, vi } from "vitest";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";
import { ADMIN_SECRET, modules, setup } from "./convex.setup";

const details = {
  name: "Кухня Антрацит",
  description: "Матова кухня с остров и вградени уреди.",
  category: "Кухни",
  isFeatured: false,
};

// A new public function must be added here by hand, next to its test.
const PUBLIC_READS = [
  "products:count",
  "products:get",
  "products:getById",
  "products:getFeatured",
  "products:getFiltered",
  "products:getImageUrl",
  "products:getImageUrls",
  "products:getPaginated",
  "products:getRelated",
  "products:getStats",
];
const PUBLIC_GUARDED = [
  "ai:generateProductInfo",
  "loginAttempts:claim",
  "loginAttempts:reset",
  "products:create",
  "products:generateUploadUrl",
  "products:remove",
  "products:update",
];

test("the list of public functions is the one reviewed here", async () => {
  const found: string[] = [];
  for (const [path, load] of Object.entries(modules)) {
    if (path.includes("_generated")) continue;
    const file = path.replace("../convex/", "").replace(/\.ts$/, "");
    const exports = (await load()) as Record<string, unknown>;
    for (const [name, value] of Object.entries(exports)) {
      const fn = value as { isPublic?: boolean; isQuery?: boolean } | null;
      if (!fn?.isPublic) continue;
      found.push(`${file}:${name}`);
      // Queries cannot write, so everything else needs the secret.
      expect(fn.isQuery ?? false).toBe(
        PUBLIC_READS.includes(`${file}:${name}`),
      );
    }
  }
  expect(found.sort()).toEqual([...PUBLIC_READS, ...PUBLIC_GUARDED].sort());
});

describe("without the admin secret", () => {
  async function attempts(adminToken: string) {
    const { t, storeFile } = setup();
    const image = await storeFile();
    const id = await t.run((ctx) =>
      ctx.db.insert("products", { ...details, images: [image], createdAt: 1 }),
    );
    return {
      t,
      id,
      image,
      calls: {
        create: () =>
          t.mutation(api.products.create, {
            ...details,
            images: [image],
            adminToken,
          }),
        update: () =>
          t.mutation(api.products.update, {
            id,
            name: "Чуждо име",
            adminToken,
          }),
        remove: () => t.mutation(api.products.remove, { id, adminToken }),
        upload: () =>
          t.mutation(api.products.generateUploadUrl, { adminToken }),
      },
    };
  }

  async function expectAllRefused(
    adminToken: string,
    secret?: string,
  ): Promise<void> {
    const { t, id, image, calls } = await attempts(adminToken);
    if (secret !== undefined) vi.stubEnv("ADMIN_API_SECRET", secret);
    for (const call of Object.values(calls)) {
      await expect(call()).rejects.toThrow("Нямате достъп");
    }
    await t.run(async (ctx) => {
      expect(await ctx.db.query("products").collect()).toHaveLength(1);
      expect((await ctx.db.get(id))?.name).toBe(details.name);
      expect(await ctx.storage.getUrl(image)).not.toBeNull();
    });
  }

  test("a wrong secret changes nothing", async () => {
    await expectAllRefused("wrong");
    await expectAllRefused("x".repeat(ADMIN_SECRET.length));
    await expectAllRefused("");
  });

  test("a missing or short setting refuses everyone", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expectAllRefused("", "");
    await expectAllRefused("undefined", "");
    await expectAllRefused("short", "short");
  });

  test("a call with no secret at all is refused", async () => {
    const { t, id, image } = await attempts("");
    const old = (fn: unknown, args: object) =>
      t.mutation(fn as typeof api.products.update, args as never);
    await expect(
      old(api.products.create, { ...details, images: [image] }),
    ).rejects.toThrow();
    await expect(old(api.products.update, { id, name: "x" })).rejects.toThrow();
    await expect(old(api.products.remove, { id })).rejects.toThrow();
    await expect(old(api.products.generateUploadUrl, {})).rejects.toThrow();
    expect(await t.query(api.products.getById, { id })).toMatchObject(details);
  });
});

describe("with the admin secret", () => {
  const adminToken = ADMIN_SECRET;

  test("a product is created, changed and removed with its photos", async () => {
    const { t, storeFile } = setup();
    const image = await storeFile();

    const id = await t.mutation(api.products.create, {
      ...details,
      images: [image],
      adminToken,
    });
    const created = await t.query(api.products.getById, { id });
    expect(created).toMatchObject(details);
    expect(created).not.toHaveProperty("adminToken");

    await t.mutation(api.products.update, { id, name: "Ново име", adminToken });
    const updated = await t.query(api.products.getById, { id });
    expect(updated).toMatchObject({ ...details, name: "Ново име" });
    expect(updated).not.toHaveProperty("adminToken");

    await t.mutation(api.products.remove, { id, adminToken });
    expect(await t.query(api.products.getById, { id })).toBeNull();
    expect(await t.run((ctx) => ctx.storage.getUrl(image))).toBeNull();
  });

  test("values the catalogue should not hold are refused in Bulgarian", async () => {
    const { t, storeFile } = setup();
    const image = await storeFile();
    const create = (change: Partial<typeof details & { images: unknown }>) =>
      t.mutation(api.products.create, {
        ...details,
        images: [image],
        ...change,
        adminToken,
      } as never);

    await expect(create({ name: "  " })).rejects.toThrow("Името");
    await expect(create({ name: "a".repeat(151) })).rejects.toThrow("Името");
    await expect(create({ description: "къс" })).rejects.toThrow("Описанието");
    await expect(create({ description: "a".repeat(500_000) })).rejects.toThrow(
      "Описанието",
    );
    await expect(create({ category: "Измислена" })).rejects.toThrow(
      "категория",
    );
    await expect(create({ images: [] })).rejects.toThrow("поне една снимка");

    const many = await Promise.all(
      Array.from({ length: 11 }, () => storeFile()),
    );
    await expect(create({ images: many })).rejects.toThrow("най-много 10");
    expect(await t.query(api.products.count, {})).toBe(0);
  });

  test("a photo must be an image of a sensible size", async () => {
    const { t, storeFile } = setup();
    const save = (images: Id<"_storage">[]) =>
      t.mutation(api.products.create, { ...details, images, adminToken });

    const good = await storeFile("image/png");
    await expect(save([await storeFile("text/html")])).rejects.toThrow(
      "Снимка 1 не е JPG, PNG или WebP",
    );
    await expect(
      save([good, await storeFile("image/svg+xml")]),
    ).rejects.toThrow("Снимка 2");
    await expect(
      save([await storeFile("image/jpeg", 11 * 1024 * 1024)]),
    ).rejects.toThrow("по-голяма от 10 MB");
    await save([good]);
  });

  test("an older product that breaks the rules can still be edited", async () => {
    const { t, storeFile } = setup();
    const odd = await storeFile("image/heic");
    const old = {
      name: "X",
      description: "",
      category: "Стара категория",
      images: [odd],
      isFeatured: false,
    };
    const id = await t.run((ctx) =>
      ctx.db.insert("products", { ...old, createdAt: 1 }),
    );

    await t.mutation(api.products.update, { id, isFeatured: true, adminToken });
    await t.mutation(api.products.update, {
      ...old,
      id,
      images: [odd, await storeFile()],
      adminToken,
    });
    await expect(
      t.mutation(api.products.update, { id, category: "Друга", adminToken }),
    ).rejects.toThrow("категория");
  });

  test("at most 6 products are featured", async () => {
    const { t, storeFile } = setup();
    const images = [await storeFile()];
    const ids = await t.run((ctx) =>
      Promise.all(
        Array.from({ length: 7 }, (_, i) =>
          ctx.db.insert("products", {
            ...details,
            images,
            isFeatured: i < 6,
            createdAt: i,
          }),
        ),
      ),
    );

    await expect(
      t.mutation(api.products.update, {
        id: ids[6]!,
        isFeatured: true,
        adminToken,
      }),
    ).rejects.toThrow("Максималният брой препоръчани продукти е 6");
    await expect(
      t.mutation(api.products.create, {
        ...details,
        images,
        isFeatured: true,
        adminToken,
      }),
    ).rejects.toThrow("Максималният брой");
    // One that is featured already can be saved again.
    await t.mutation(api.products.update, {
      id: ids[0]!,
      isFeatured: true,
      adminToken,
    });
  });

  test("a product whose photo file is already gone can be removed", async () => {
    const { t, storeFile } = setup();
    const gone = await storeFile();
    const left = await storeFile();
    const id = await t.mutation(api.products.create, {
      ...details,
      images: [gone, left],
      adminToken,
    });
    await t.run((ctx) => ctx.storage.delete(gone));

    await t.mutation(api.products.remove, { id, adminToken });
    expect(await t.query(api.products.getById, { id })).toBeNull();
    expect(await t.run((ctx) => ctx.storage.getUrl(left))).toBeNull();
  });

  test("a photo that another product shows stays when a product is removed", async () => {
    const { t, storeFile } = setup();
    const shared = await storeFile();
    const own = await storeFile();
    const create = (images: (typeof shared)[]) =>
      t.mutation(api.products.create, { ...details, images, adminToken });
    const urlOf = (id: typeof shared) => t.run((ctx) => ctx.storage.getUrl(id));
    const first = await create([shared, own]);
    const second = await create([shared]);

    await t.mutation(api.products.remove, { id: first, adminToken });
    expect(await urlOf(shared)).not.toBeNull();
    expect(await urlOf(own)).toBeNull();

    await t.mutation(api.products.remove, { id: second, adminToken });
    expect(await urlOf(shared)).toBeNull();
  });

  test("a deleted product cannot be changed", async () => {
    const { t, storeFile } = setup();
    const id = await t.mutation(api.products.create, {
      ...details,
      images: [await storeFile()],
      adminToken,
    });
    await t.mutation(api.products.remove, { id, adminToken });
    await expect(
      t.mutation(api.products.update, { id, name: "Ново", adminToken }),
    ).rejects.toThrow("вече не съществува");
  });
});
