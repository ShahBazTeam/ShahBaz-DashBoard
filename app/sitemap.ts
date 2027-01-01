import type { MetadataRoute } from "next";
import { DEMO_NOW } from "@/lib/mock-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Only the public landing page is indexable; the admin panel is noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: DEMO_NOW, changeFrequency: "weekly", priority: 1 }];
}
