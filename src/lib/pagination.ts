/** The page an address asks for, kept between 1 and the last page. */
export function pageFromAddress(value: string, totalPages: number): number {
  const page = /^\d+$/.test(value) ? Number(value) : 1;
  return Math.min(Math.max(page, 1), Math.max(totalPages, 1));
}
