import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { TOPICS, UPDATED } from "./saudi/guide/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/build", "/write", "/about", "/contact", "/privacy", "/saudi", "/saudi/quiz", "/saudi/videos", "/saudi/riyadh-rents"].map((path) => ({ url: SITE_URL + path })),
    { url: `${SITE_URL}/saudi/guide`, lastModified: UPDATED },
    ...TOPICS.map((t) => ({ url: `${SITE_URL}/saudi/guide/${t.slug}`, lastModified: t.updated ?? UPDATED })),
  ];
}
