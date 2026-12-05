import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Compressor from "@/components/Compressor";
import { tools } from "@/config/tools";
import { site } from "@/config/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: { absolute: t.title }, description: t.description, alternates: { canonical: `/tools/${t.slug}` },
    openGraph: { title: t.title, description: t.description, url: `/tools/${t.slug}` } };
}
export default async function ToolPage({ params }: P) {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) notFound();
  const ld = [
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: t.h1, applicationCategory: "MultimediaApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: `${site.url}/tools/${t.slug}` },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: t.h1, item: `${site.url}/tools/${t.slug}` }] },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm text-neutral-500"><Link href="/" className="hover:underline">Home</Link> / {t.h1}</nav>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{t.h1}</h1>
      <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">{t.intro}</p>
      <div className="mt-6"><Compressor key={t.slug} tool={t} /></div>
    </>
  );
}