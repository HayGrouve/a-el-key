/**
 * Structured data for a script tag. Escaping "<" keeps text typed by people,
 * such as a product's name, from closing the tag.
 */
export function jsonLdHtml(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
