export const FURNITURE_CATEGORIES = [
  "Кухни",
  "Спални",
  "Всекидневни",
  "Детски стаи",
  "Антрета",
  "Гардероби",
  "Офиси",
  "Други",
] as const;

export type FurnitureCategory = (typeof FURNITURE_CATEGORIES)[number];

export const ADMIN_SESSION_COOKIE = "admin_session";
export const SESSION_DURATION_DAYS = 7;

