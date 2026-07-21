import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.elpmarkets.com/", priority: 1, changeFrequency: "monthly" },
    { url: "https://www.elpmarkets.com/about", priority: 0.8, changeFrequency: "monthly" },
  ];
}
