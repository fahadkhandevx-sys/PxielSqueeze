import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/posts";
export const metadata: Metadata = { title: "Blog", description: "Guides to image formats, compression and web performance.", alternates: { canonical: "/blog" } };
export default function Blog() {
  return (<><h1 className="text-3xl font-bold">Blog</h1>
    <ul className="mt-4 space-y-4">{posts.map((p) => <li key={p.slug}><h2 className="text-xl font-semibold"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2><p className="text-neutral-600 dark:text-neutral-400">{p.description}</p></li>)}</ul></>);
}
