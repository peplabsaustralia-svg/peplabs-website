import type { MetadataRoute } from "next";

import { products, siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.websiteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, priority: 1.0, changeFrequency: "weekly" },
    { url: `${base}/products`, lastModified, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/about`, lastModified, priority: 0.6, changeFrequency: "monthly" },
    { url: `${base}/faq`, lastModified, priority: 0.5, changeFrequency: "monthly" },
    { url: `${base}/contact`, lastModified, priority: 0.5, changeFrequency: "monthly" },
    { url: `${base}/shipping`, lastModified, priority: 0.4, changeFrequency: "monthly" },
    { url: `${base}/returns`, lastModified, priority: 0.4, changeFrequency: "monthly" },
    { url: `${base}/privacy`, lastModified, priority: 0.2, changeFrequency: "yearly" },
    { url: `${base}/terms`, lastModified, priority: 0.2, changeFrequency: "yearly" },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${base}/products/${product.id}`,
    lastModified,
    priority: 0.8,
    changeFrequency: "weekly",
  }));

  return [...staticRoutes, ...productRoutes];
}
