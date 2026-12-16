import { ConvexError } from "convex/values";
import type { Doc } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";
import {
  FURNITURE_CATEGORIES,
  MAX_DESCRIPTION_LENGTH,
  MAX_FEATURED_PRODUCTS,
  MAX_NAME_LENGTH,
  MAX_PHOTO_BYTES,
  MAX_PRODUCT_PHOTOS,
  MIN_DESCRIPTION_LENGTH,
  MIN_NAME_LENGTH,
  PHOTO_TYPES,
} from "../../src/lib/constants";

type ProductFields = Pick<
  Doc<"products">,
  "name" | "description" | "category" | "images" | "isFeatured"
>;

function checkLength(label: string, text: string, min: number, max: number) {
  const length = text.trim().length;
  if (length < min || text.length > max) {
    throw new ConvexError(
      `${label} трябва да е между ${min} и ${max} символа.`,
    );
  }
}

/**
 * Refuses a product the catalogue should not hold. Values the product already
 * has are not checked again, so older products stay editable.
 */
export async function checkProductFields(
  ctx: MutationCtx,
  fields: Partial<ProductFields>,
  saved: ProductFields | null,
) {
  const { name, description, category, images, isFeatured } = fields;

  if (name !== undefined && name !== saved?.name) {
    checkLength("Името", name, MIN_NAME_LENGTH, MAX_NAME_LENGTH);
  }

  if (description !== undefined && description !== saved?.description) {
    checkLength(
      "Описанието",
      description,
      MIN_DESCRIPTION_LENGTH,
      MAX_DESCRIPTION_LENGTH,
    );
  }

  if (
    category !== undefined &&
    category !== saved?.category &&
    !(FURNITURE_CATEGORIES as readonly string[]).includes(category)
  ) {
    throw new ConvexError("Моля, изберете категория от списъка.");
  }

  if (images !== undefined) {
    const savedImages = new Set(saved?.images);
    const added = images.filter((id) => !savedImages.has(id));

    if (images.length === 0 && saved?.images.length !== 0) {
      throw new ConvexError("Моля, качете поне една снимка.");
    }
    if (added.length > 0 && images.length > MAX_PRODUCT_PHOTOS) {
      throw new ConvexError(
        `Продуктът може да има най-много ${MAX_PRODUCT_PHOTOS} снимки.`,
      );
    }

    for (const id of added) {
      const file = await ctx.db.system.get(id);
      const position = images.indexOf(id) + 1;
      if (!file || !PHOTO_TYPES.includes(file.contentType ?? "")) {
        throw new ConvexError(
          `Снимка ${position} не е JPG, PNG или WebP. Премахнете я и качете друга.`,
        );
      }
      if (file.size > MAX_PHOTO_BYTES) {
        throw new ConvexError(
          `Снимка ${position} е по-голяма от ${MAX_PHOTO_BYTES / 1024 / 1024} MB. Премахнете я и качете по-малка.`,
        );
      }
    }
  }

  if (isFeatured && !saved?.isFeatured) {
    const featured = await ctx.db
      .query("products")
      .withIndex("by_featured", (q) => q.eq("isFeatured", true))
      .collect();

    if (featured.length >= MAX_FEATURED_PRODUCTS) {
      throw new ConvexError(
        `Максималният брой препоръчани продукти е ${MAX_FEATURED_PRODUCTS}. Моля, премахнете някой от тях, преди да добавите нов.`,
      );
    }
  }
}
