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

export const BASE_URL = "https://www.a-el-key.com";
