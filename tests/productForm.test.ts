import { zodResolver } from "@hookform/resolvers/zod";
import { describe, expect, test } from "vitest";
import { productFormSchema, type ProductFormValues } from "@/lib/productForm";

const VALID: ProductFormValues = {
  name: "Кухня",
  description: "Бяла кухня с дъбов плот",
  category: "Кухни",
  images: ["photo"],
  isFeatured: false,
};

/** Fills in the form the way the product window does, and submits it. */
const submit = (changes: Record<string, unknown> = {}) =>
  zodResolver(productFormSchema)(
    { ...VALID, ...changes } as ProductFormValues,
    undefined,
    { fields: {}, shouldUseNativeValidation: false },
  );

/** The text shown under each refused field. */
async function messages(changes: Record<string, unknown>) {
  const { errors } = await submit(changes);
  return Object.fromEntries(
    Object.entries(errors).map(([field, error]) => [field, error.message]),
  );
}

const NAME = "Името трябва да е поне 2 символа";
const DESCRIPTION = "Описанието трябва да е поне 10 символа";
const CATEGORY = "Моля, изберете категория";
const IMAGES = "Моля, качете поне една снимка";

describe("the product window", () => {
  test("accepts a filled-in product and trims its text", async () => {
    const { values, errors } = await submit({
      name: "  Кухня ",
      description: ` ${VALID.description}\n`,
    });
    expect(errors).toEqual({});
    expect(values).toEqual(VALID);
  });

  test("says in Bulgarian what an empty form lacks", async () => {
    expect(
      await messages({ name: "", description: "", category: "", images: [] }),
    ).toEqual({
      name: NAME,
      description: DESCRIPTION,
      category: CATEGORY,
      images: IMAGES,
    });
  });

  test.each([
    [{ name: "К" }, { name: NAME }],
    [{ name: "  К  " }, { name: NAME }],
    [{ description: "Девет зна" }, { description: DESCRIPTION }],
    [{ description: `Кратко${" ".repeat(9)}` }, { description: DESCRIPTION }],
    [{ name: "Ку", description: "Десет знак" }, {}],
  ])("%j", async (changes, expected) => {
    expect(await messages(changes)).toEqual(expected);
  });

  // An AI answer can come without a name or a description.
  test.each([undefined, null])(
    "text that is %s counts as empty",
    async (none) => {
      expect(await messages({ name: none, description: none })).toEqual({
        name: NAME,
        description: DESCRIPTION,
      });
    },
  );
});
