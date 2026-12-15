import { describe, expect, test } from "vitest";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";
import { catalogueAddress, pageFromAddress } from "@/lib/pagination";
import { changedFields } from "@/lib/productChanges";
import { pageMetadata } from "@/lib/seo";
import { setup } from "./convex.setup";

async function catalogue() {
  const { t } = setup();
  const add = (name: string, category: string, description: string) =>
    t.run((ctx) =>
      ctx.db.insert("products", {
        name,
        category,
        description,
        images: [],
        isFeatured: false,
        createdAt: 1,
      }),
    );
  // Saved the way the 99 existing products are, with no search field.
  const ids = {
    island: await add("Остров Антрацит", "Кухни", "Плот от кварц."),
    kitchen: await add("Бяла кухня", "Кухни", "Матови вратички."),
    bed: await add("Спалня Дъб", "Спални", "Легло с ракла до кухнята."),
    desk: await add("Бюро", "Офиси", "Масив орех с чекмеджета."),
  };
  const search = async (text: string, categories?: string[]) =>
    (await t.query(api.products.getFiltered, { search: text, categories })).map(
      (p) => p.name,
    );
  return { t, ids, search };
}

test("search covers the name, the category and the description", async () => {
  const { search } = await catalogue();
  // The category's own name, which used to find nothing.
  expect((await search("Кухни")).sort()).toEqual(
    ["Бяла кухня", "Остров Антрацит", "Спалня Дъб"].sort(),
  );
  expect((await search("кухня"))[0]).toBe("Бяла кухня");
  expect(await search("КВАРЦ")).toEqual(["Остров Антрацит"]);
  expect(await search("чекм")).toEqual(["Бюро"]);
  expect(await search("няматакова")).toEqual([]);
});

test("every word counts, and any word will do when none has them all", async () => {
  const { search } = await catalogue();
  expect(await search("бяла кухня")).toEqual(["Бяла кухня"]);
  expect((await search("бюро антрацит")).sort()).toEqual([
    "Бюро",
    "Остров Антрацит",
  ]);
  expect(await search("кухни", ["Спални"])).toEqual(["Спалня Дъб"]);
});

describe("short and inflected words", () => {
  async function shop() {
    const { t } = setup();
    const add = (name: string, category: string, description: string) =>
      t.run((ctx) =>
        ctx.db.insert("products", {
          name,
          category,
          description,
          images: [],
          isFeatured: false,
          createdAt: 1,
        }),
      );
    const filler = "Скрин със стъклен плот и чекмеджета с плавно затваряне.";
    for (let i = 0; i < 20; i++) await add(`Етажерка ${i}`, "Други", filler);
    await add("Спалня Дъб", "Спални", "Легло с ракла за завивки.");
    await add("ТВ шкаф", "Всекидневни", "Шкаф за телевизор.");
    await add("Маса от масив", "Масив", "Трапезна маса.");
    return {
      add,
      search: async (text: string) =>
        (await t.query(api.products.getFiltered, { search: text })).map(
          (p) => p.name,
        ),
    };
  }

  test("linking words do not match everything", async () => {
    const { search } = await shop();
    for (const text of ["диван с ракла", "диван и ракла", "ракла за диван"]) {
      expect(await search(text)).toEqual(["Спалня Дъб"]);
    }
    expect(await search("диван")).toEqual([]);
    expect(await search("диван с")).toEqual([]);
  });

  test("a short word counts as a whole word, or as the start of a name", async () => {
    const { search } = await shop();
    expect(await search("тв шкаф")).toEqual(["ТВ шкаф"]);
    expect(await search("тв")).toEqual(["ТВ шкаф"]);
    expect(await search("с")).toEqual(["Спалня Дъб"]);
    expect(await search("ма")).toEqual(["Маса от масив"]);
  });

  test("a word finds its other forms, both ways", async () => {
    const { add, search } = await shop();
    const forms = ["Ъглови дивани", "Диванът Рила", "Диванче за антре"];
    for (const name of forms) await add(name, "Всекидневни", "Мека мебел.");
    expect((await search("диван")).sort()).toEqual([...forms].sort());
    for (const text of ["дивани", "дивана", "диваните"]) {
      expect(await search(text)).toContain("Диванът Рила");
      expect(await search(text)).toContain("Ъглови дивани");
    }
    expect((await search("диван с ракла")).sort()).toEqual(
      [...forms, "Спалня Дъб"].sort(),
    );

    for (const [one, text] of [
      ["Библиотека със столове", "стол"],
      ["Кухненска маса", "маси"],
      ["Бюро Витоша", "бюрата"],
      ["Гардероб Пирин", "гардероби"],
      ["Шкафове за баня", "шкаф"],
    ] as const) {
      await add(one, "Други", "По поръчка.");
      expect(await search(text)).toContain(one);
    }
    // "маса" is not "масив".
    await add("Легло Родопи", "Масив", "Легло от масив бук.");
    expect(await search("маса")).not.toContain("Легло Родопи");
  });
});

test("catalogue addresses keep the filters and leave out page 1", () => {
  const none = { search: "", categories: [] };
  expect(catalogueAddress(none)).toBe("/products");
  expect(catalogueAddress(none, 2)).toBe("/products?p=2");
  const address = catalogueAddress(
    { search: "бяла кухня", categories: ["Кухни", "Други"] },
    3,
  );
  expect(
    Object.fromEntries(new URL(address, "https://x").searchParams),
  ).toEqual({ q: "бяла кухня", cat: "Кухни,Други", p: "3" });
});

test("the code under a product's name still finds it", async () => {
  const { t, ids } = await catalogue();
  const found = await t.query(api.products.get, { search: ids.desk });
  expect(found.map((p) => p.name)).toEqual(["Бюро"]);
});

test("a mistyped product id is a missing product, not an error", async () => {
  const { t, ids } = await catalogue();
  for (const id of ["", "abc", `${ids.desk}x`, "../../admin", "продукт"]) {
    expect(await t.query(api.products.getById, { id })).toBeNull();
  }
  expect(await t.query(api.products.getById, { id: ids.desk })).toMatchObject({
    name: "Бюро",
  });
});

test.each([
  ["", 1],
  ["1", 1],
  ["9", 9],
  ["99", 9],
  ["0", 1],
  ["-2", 1],
  ["abc", 1],
  ["2abc", 1],
  ["1.5", 1],
])("page '%s' of 9 opens page %i", (value, page) => {
  expect(pageFromAddress(value, 9)).toBe(page);
});

test("an empty catalogue is on page 1", () => {
  expect(pageFromAddress("5", 0)).toBe(1);
});

test("only changed fields are saved", () => {
  const [a, b] = ["a", "b"] as Id<"_storage">[] as [
    Id<"_storage">,
    Id<"_storage">,
  ];
  const opened = {
    name: "Бюро",
    description: "Описание",
    category: "Офиси",
    images: [a, b],
    isFeatured: true,
  };
  expect(changedFields(opened, { ...opened, images: [a, b] })).toEqual({});
  expect(changedFields(opened, { ...opened, name: "Ново" })).toEqual({
    name: "Ново",
  });
  expect(
    changedFields(opened, { ...opened, isFeatured: false, images: [b, a] }),
  ).toEqual({ isFeatured: false, images: [b, a] });
});

test("each page names its own address and a share picture", () => {
  const page = { title: "За нас", description: "Текст", path: "/about" };
  expect(pageMetadata(page)).toMatchObject({
    alternates: { canonical: "/about" },
    openGraph: { url: "/about", images: [{ url: "/og-image.jpg" }] },
  });
  expect(
    pageMetadata({ ...page, shareImage: "https://x/1.jpg" }),
  ).toMatchObject({ openGraph: { images: [{ url: "https://x/1.jpg" }] } });
});
