import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { tools } from "@/config/tools";
import { posts } from "@/content/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tools", "/tools/image-size-calculator", "/blog", "/about", "/contact", "/privacy-policy", "/terms-of-service"];
  return [...pages.map((p) => ({ url: site.url + p })), ...tools.map((t) => ({ url: `${site.url}/tools/${t.slug}` })), ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated }))];
}
