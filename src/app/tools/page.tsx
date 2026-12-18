import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/config/tools";
export const metadata: Metadata = {
  "title": "Free Image Tools for JPG, PNG and WebP",
  "description": "Choose a browser tool to compress, resize or convert images. Start with a format or pick a target of 100 KB, 200 KB or 500 KB.",
  "alternates": {
    "canonical": "/tools"
  },
  "openGraph": {
    "title": "Free Image Tools for JPG, PNG and WebP",
    "description": "Choose a browser tool to compress, resize or convert images. Start with a format or pick a target of 100 KB, 200 KB or 500 KB.",
    "url": "/tools",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Free Image Tools for JPG, PNG and WebP",
    "description": "Choose a browser tool to compress, resize or convert images. Start with a format or pick a target of 100 KB, 200 KB or 500 KB."
  }
};
export default function Tools() {
  return (<><h1 className="text-3xl font-bold">Free image tools</h1><p className="mt-3">Choose a file format if you need to preserve transparency or compatibility. For an upload limit, start with the closest target size and check the downloaded file.</p>
    <ul className="mt-4 space-y-3"><li><Link className="font-medium text-blue-700 underline dark:text-blue-400" href="/tools/image-size-calculator">Image size calculator</Link><p>Calculate the reduction needed to meet an upload limit.</p></li>{tools.map((t) => <li key={t.slug}><Link className="font-medium text-blue-700 underline dark:text-blue-400" href={`/tools/${t.slug}`}>{t.h1}</Link><p className="text-sm text-neutral-600 dark:text-neutral-400">{t.description}</p></li>)}</ul></>);
}
