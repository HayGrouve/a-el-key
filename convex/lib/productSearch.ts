import type { Doc } from "../_generated/dataModel";

const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

// "кухня" and "кухни" should find the same products, so longer words are
// compared without their last vowel.
const stemOf = (word: string) =>
  word.length > 4 ? word.replace(/[аеиоуъюя]$/, "") : word;

/**
 * Looks for the words in the name, category and description, and for the code
 * in the id. Products with every word are preferred; if there are none, those
 * with any of them are returned. Matches in the name come first.
 *
 * It reads the products themselves instead of a search index, so products
 * saved before this search existed are found too.
 */
export function searchProducts(
  products: Doc<"products">[],
  search: string,
): Doc<"products">[] {
  const code = search.trim().toLowerCase();
  const stems = wordsOf(search).map(stemOf);

  const scored = products.map((product) => {
    const name = wordsOf(product.name);
    const rest = wordsOf(`${product.category} ${product.description}`);
    const inName = stems.filter((s) => name.some((w) => w.startsWith(s)));
    const found = stems.filter((s) =>
      [...name, ...rest].some((w) => w.startsWith(s)),
    );
    const hasCode = product._id.toLowerCase().includes(code);
    return {
      product,
      found: hasCode ? stems.length : found.length,
      inName: inName.length,
      hasCode,
    };
  });

  const every = scored.filter(
    (p) => p.hasCode || (stems.length > 0 && p.found === stems.length),
  );
  const matches = every.length > 0 ? every : scored.filter((p) => p.found > 0);

  return matches
    .sort((a, b) => b.inName - a.inName || b.found - a.found)
    .map((p) => p.product);
}
