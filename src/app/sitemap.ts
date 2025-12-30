import { type MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";
import { api } from "../../convex/_generated/api";
import { fetchQuery } from "convex/nextjs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch products for dynamic routes
  const products = await fetchQuery(api.products.getFiltered, {});

  const productUrls = products.map((product) => ({
    url: `${BASE_URL}/products/${product._id}`,
    lastModified: new Date(product._creationTime),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const staticUrls = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];

  return [...staticUrls, ...productUrls];
}

