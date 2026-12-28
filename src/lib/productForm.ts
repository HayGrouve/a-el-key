import * as z from "zod";
import { MIN_DESCRIPTION_LENGTH, MIN_NAME_LENGTH } from "./constants";

const NAME = `Името трябва да е поне ${MIN_NAME_LENGTH} символа`;
const DESCRIPTION = `Описанието трябва да е поне ${MIN_DESCRIPTION_LENGTH} символа`;

/** What the product window in the admin accepts, with the text it shows. */
export const productFormSchema = z.object({
  // The text is given twice: an AI answer can leave the field without a value,
  // and Zod would then show its own English text.
  name: z.string(NAME).trim().min(MIN_NAME_LENGTH, NAME),
  description: z
    .string(DESCRIPTION)
    .trim()
    .min(MIN_DESCRIPTION_LENGTH, DESCRIPTION),
  category: z.string().min(1, "Моля, изберете категория"),
  images: z.array(z.string()).min(1, "Моля, качете поне една снимка"),
  isFeatured: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
