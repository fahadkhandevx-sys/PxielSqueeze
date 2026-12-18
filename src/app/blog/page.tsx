import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/posts";
export const metadata: Metadata = {
  "title": "Image Compression and Format Guides",
  "description": "Compare JPG, PNG and WebP, reduce image sizes for websites and learn how to balance compression quality with file size.",
  "alternates": {
    "canonical": "/blog"
  },
  "openGraph": {
    "title": "Image Compression and Format Guides",
    "description": "Compare JPG, PNG and WebP, reduce image sizes for websites and learn how to balance compression quality with file size.",
    "url": "/blog",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Image Compression and Format Guides",
    "description": "Compare JPG, PNG and WebP, reduce image sizes for websites and learn how to balance compression quality with file size."
  }
};
export default function Blog() {
  return (<><h1 className="text-3xl font-bold">Image compression guides</h1>
    <ul className="mt-4 space-y-4">{posts.map((p) => <li key={p.slug}><h2 className="text-xl font-semibold"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2><p className="text-neutral-600 dark:text-neutral-400">{p.description}</p></li>)}</ul></>);
}
