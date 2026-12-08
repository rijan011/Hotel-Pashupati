import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { posts } from "@/content/blog";
import { gallery, img } from "@/lib/images";

const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
  ["", 1, "weekly"], ["/rooms", 0.9, "monthly"], ["/restaurant", 0.9, "monthly"], ["/restaurant/menu", 0.9, "weekly"],
  ["/events", 0.85, "monthly"], ["/surendra-bhattarai", 0.8, "monthly"], ["/book", 0.8, "yearly"], ["/contact", 0.8, "yearly"],
  ["/location", 0.7, "yearly"], ["/about", 0.7, "yearly"], ["/gallery", 0.6, "monthly"], ["/reviews", 0.6, "monthly"], ["/faq", 0.7, "monthly"], ["/blog", 0.6, "weekly"],
];
const u = (p: string) => `${SITE_URL}${p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({
      url: u(p), lastModified: now, priority, changeFrequency,
      images: p === "" ? [u(img.exterior.src)] : p === "/gallery" ? gallery.map((g) => u(g.src.src)) : p === "/surendra-bhattarai" ? [u(img.owner.src)] : undefined,
    })),
    ...posts.map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: new Date(p.date), priority: 0.6, changeFrequency: "monthly" as const })),
  ];
}
