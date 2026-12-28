import type { MetadataRoute } from "next";
import { projects } from "@/data/content";

// Set NEXT_PUBLIC_SITE_URL to the real domain when deploying.
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ridoy-mojumder.framer.website";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/free-fix`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
