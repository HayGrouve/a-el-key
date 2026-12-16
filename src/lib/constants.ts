export const FURNITURE_CATEGORIES = [
  "Кухни",
  "Спални",
  "Всекидневни",
  "Детски стаи",
  "Антрета",
  "Гардероби",
  "Тоалетки",
  "Масив",
  "Офиси",
  "Други",
] as const;

export type FurnitureCategory = (typeof FURNITURE_CATEGORIES)[number];

export const ADMIN_SESSION_COOKIE = "admin_session";
export const SESSION_DURATION_DAYS = 7;

export const DAILY_AI_LIMIT = 50;

export const MAX_FEATURED_PRODUCTS = 6;
export const PRODUCTS_PER_PAGE = 12;

// Checked by the admin form and again by Convex before a product is saved.
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 150;
export const MIN_DESCRIPTION_LENGTH = 10;
export const MAX_DESCRIPTION_LENGTH = 5000;
export const MAX_PRODUCT_PHOTOS = 10;
export const PHOTO_TYPES: readonly string[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;

// Shown when the answer of an admin action never arrives. With an expired
// session the middleware sends the request to the login page instead.
export const ACTION_FAILED =
  "Няма връзка или сесията Ви е изтекла. Влезте отново в нов раздел на браузъра и опитайте пак.";

export const BASE_URL = "https://www.a-el-key.com";
