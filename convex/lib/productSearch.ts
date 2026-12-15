import type { Doc } from "../_generated/dataModel";

const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

// Words that say nothing about a product.
const LINKING_WORDS = new Set(
  "без в във до за и или на над от по под при с със".split(" "),
);

/**
 * A word without its article and plural ending, so that "диван", "дивани" and
 * "диваните" are the same word. It is rough, and only used to compare words.
 */
function stemOf(word: string) {
  const bare = word.replace(/(?<=.{4})(ът|ят|та|то|те)$/, "");
  const single = bare.replace(/(?<=.{3})(ове|еве)$/, "");
  return single !== bare ? single : bare.replace(/(?<=.{3})[аеиоуъюя]$/, "");
}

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
  const typed = wordsOf(search);
  const telling = typed.filter((word) => !LINKING_WORDS.has(word));

  // One or two letters begin words in almost every description. Next to a
  // longer word they must be a whole word, such as "ТВ". Alone they are the
  // start of something being typed, and only names are looked at.
  const isLong = (word: string) => word.length > 2;
  const onlyNames = !telling.some(isLong);
  const wanted = (onlyNames ? typed : telling).map((word) => ({
    word,
    stem: stemOf(word),
    asStart: onlyNames || isLong(word),
  }));

  const scored = products.map((product) => {
    const name = wordsOf(product.name);
    const everything = onlyNames
      ? name
      : [...name, ...wordsOf(`${product.category} ${product.description}`)];
    const countIn = (words: string[]) =>
      wanted.filter(({ word, stem, asStart }) =>
        words.some(
          (w) =>
            (asStart ? w.startsWith(word) : w === word) || stemOf(w) === stem,
        ),
      ).length;
    return {
      product,
      found: countIn(everything),
      inName: countIn(name),
      hasCode: product._id.toLowerCase().includes(code),
    };
  });

  const every = scored.filter(
    (p) => p.hasCode || (wanted.length > 0 && p.found === wanted.length),
  );
  const matches = every.length > 0 ? every : scored.filter((p) => p.found > 0);

  return matches
    .sort((a, b) => b.inName - a.inName || b.found - a.found)
    .map((p) => p.product);
}
