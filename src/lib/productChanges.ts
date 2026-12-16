import type { ProductInput } from "@/app/admin/dashboard/actions";

/**
 * Only what was changed in the form. Sending the rest too would undo changes
 * made meanwhile in another window.
 */
export function changedFields(
  opened: ProductInput,
  form: ProductInput,
): Partial<ProductInput> {
  const samePhotos =
    opened.images.length === form.images.length &&
    opened.images.every((id, index) => id === form.images[index]);

  return {
    ...(form.name !== opened.name && { name: form.name }),
    ...(form.description !== opened.description && {
      description: form.description,
    }),
    ...(form.category !== opened.category && { category: form.category }),
    ...(form.isFeatured !== opened.isFeatured && {
      isFeatured: form.isFeatured,
    }),
    ...(!samePhotos && { images: form.images }),
  };
}
