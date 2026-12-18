import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { tools } from "@/config/tools";
import { site } from "@/config/site";
import AdSlot from "@/components/AdSlot";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", siteName: site.name, url: "/blog/"+p.slug, title: p.title, description: p.description }, twitter: { card: "summary", title: p.title, description: p.description } };
}
export default async function Post({ params }: P) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, dateModified: p.updated, author: { "@type": "Organization", name: site.author }, mainEntityOfPage: `${site.url}/blog/${p.slug}` };
  return (
    <article className="max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ ["Home", "/"], ["Blog", "/blog"], [p.title, "/blog/"+p.slug] ].map(([name,path],i)=>({ "@type": "ListItem", position:i+1, name, item:new URL(path,site.url).href })) }]).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm text-neutral-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/blog" className="hover:underline">Blog</Link></nav>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{p.title}</h1>
      <p className="mt-1 text-sm text-neutral-500">By {site.author} · Last updated {p.updated}</p>
      <nav aria-label="Table of contents" className="mt-4 rounded-md border border-neutral-200 p-3 text-sm dark:border-neutral-800"><strong>Contents</strong>
        <ul className="mt-1 list-disc pl-5">{p.sections.map((s) => <li key={s.h}><a href={`#${id(s.h)}`} className="underline">{s.h}</a></li>)}</ul></nav>
      {p.sections.map((s) => <section key={s.h} className="mt-6"><h2 id={id(s.h)} className="text-2xl font-semibold">{s.h}</h2>{s.p.map((t) => <p key={t} className="mt-2 leading-relaxed">{t}</p>)}</section>)}
      <AdSlot slot="blog-bottom" className="mt-8" />
      <h2 className="mt-10 text-xl font-semibold">Try the tools</h2>
      <ul className="mt-2 list-disc pl-5">{p.tools.map((s) => <li key={s}><Link className="text-blue-700 underline dark:text-blue-400" href={`/tools/${s}`}>{tools.find((t) => t.slug === s)?.h1}</Link></li>)}</ul>
      <h2 className="mt-8 text-xl font-semibold">Related articles</h2>
      <ul className="mt-2 list-disc pl-5">{posts.filter((x) => x.slug !== p.slug).map((x) => <li key={x.slug}><Link className="underline" href={`/blog/${x.slug}`}>{x.title}</Link></li>)}</ul>
    </article>
  );
}