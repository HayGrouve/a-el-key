import * as z from "zod";
import { MIN_DESCRIPTION_LENGTH, MIN_NAME_LENGTH } from "./constants";

/** What the product window in the admin accepts, with the text it shows. */
export const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(MIN_NAME_LENGTH, `Името трябва да е поне ${MIN_NAME_LENGTH} символа`),
  description: z
    .string()
    .trim()
    .min(
      MIN_DESCRIPTION_LENGTH,
      `Описанието трябва да е поне ${MIN_DESCRIPTION_LENGTH} символа`,
    ),
  category: z.string().min(1, "Моля, изберете категория"),
  images: z.array(z.string()).min(1, "Моля, качете поне една снимка"),
  isFeatured: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
