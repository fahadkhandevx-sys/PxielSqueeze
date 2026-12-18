import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Compressor from "@/components/Compressor";
import { tools } from "@/config/tools";
import { site } from "@/config/site";

const guides: Record<string,string[]> = {
  "image-compressor": [
    "How to compress a batch of photos",
    "Test one representative photo first. Compare fine details at full size, then apply those settings to the rest. Download a ZIP for the batch and check individual files if each upload has a limit.",
    "resize-image",
    "how-to-compress-images"
  ],
  "compress-jpg": [
    "How to keep detail in a JPEG",
    "Start at 80% quality and inspect hair, lettering and high-contrast edges. If you see blocks, increase quality or reduce pixel dimensions. Always retry from the original to avoid repeated JPEG compression.",
    "resize-image",
    "how-to-compress-images"
  ],
  "compress-png": [
    "Why a PNG can get larger",
    "Re-encoding a PNG can produce a larger file. For a 2400-pixel screenshot displayed at 600 pixels, try a 1200-pixel copy and check small text. Compare WebP if the destination accepts transparency in that format.",
    "compress-webp",
    "jpg-vs-png-vs-webp"
  ],
  "compress-webp": [
    "How to check a WebP export",
    "Inspect transparent edges against both light and dark backgrounds. Compare the download with the original at its intended display size. If a form rejects WebP, export a JPEG for photos or PNG for transparent artwork.",
    "convert-image",
    "jpg-vs-png-vs-webp"
  ],
  "resize-image": [
    "How to resize without cropping",
    "For a 4000 × 3000 photo, a maximum width of 1200 gives a 1200 × 900 copy with the same proportions. A square bounding box will not turn a landscape photo into a square. Crop first if the form needs exact dimensions.",
    "compress-jpg",
    "how-to-reduce-image-size"
  ],
  "convert-image": [
    "Which output format should you choose?",
    "For a logo, keep transparency with PNG or WebP. For a photo upload that requires JPG, select JPEG and match the background color to the destination. Converting a small JPEG to PNG cannot restore lost detail.",
    "compress-png",
    "jpg-vs-png-vs-webp"
  ],
  "compress-image-to-100kb": [
    "What if the form rejects a 100 KB photo?",
    "Check the required pixel dimensions before reducing them. Try a 95 KB target to leave room for differences in file size units. Check the downloaded photo at full size, especially faces and small text.",
    "resize-image",
    "how-to-compress-images"
  ],
  "compress-image-to-200kb": [
    "How to keep a document readable under 200 KB",
    "Crop empty margins before compression if the form permits it. Inspect the smallest characters and signatures in the result. If text blurs, start again with the original and avoid unnecessary resizing.",
    "compress-jpg",
    "how-to-compress-images"
  ],
  "compress-image-to-500kb": [
    "How to prepare a web photo under 500 KB",
    "For an 800-pixel article column, try a 1600-pixel version for high-density displays. Compare JPEG and WebP at the same width. Keep the smaller version if gradients and fine textures still look clear.",
    "compress-webp",
    "how-to-reduce-image-size"
  ]
};
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: { absolute: t.title }, description: t.description, alternates: { canonical: `/tools/${t.slug}` },
    twitter: { card: "summary", title: t.title, description: t.description }, openGraph: { siteName: site.name, type: "website", title: t.title, description: t.description, url: `/tools/${t.slug}` } };
}
export default async function ToolPage({ params }: P) {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) notFound();
  const [heading, advice, related, article] = guides[slug];
  const ld = [
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: t.h1, applicationCategory: "MultimediaApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: `${site.url}/tools/${t.slug}` },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Tools", item: site.url+"/tools" },
      { "@type": "ListItem", position: 3, name: t.h1, item: `${site.url}/tools/${t.slug}` }] },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm text-neutral-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/tools">Tools</Link> / {t.h1}</nav>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{t.h1}</h1>
      <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">{t.intro}</p>
      <div className="mt-6"><Compressor key={t.slug} tool={t} /></div>
      <section className="mt-10 max-w-3xl space-y-3 leading-7">
        <h2 className="text-2xl font-semibold">{heading}</h2>
        <p>{advice}</p>
        <p>Working with an upload limit? <Link className="underline" href="/tools/image-size-calculator">Calculate how many KB to remove</Link>.</p>
        <p>Related tool: <Link className="underline" href={"/tools/"+related}>{tools.find(x=>x.slug===related)?.h1}</Link></p>
        <p>Guide: <Link className="underline" href={"/blog/"+article}>{article==="jpg-vs-png-vs-webp" ? "Compare JPG, PNG and WebP" : article==="how-to-compress-images" ? "Compress images while preserving detail" : "Reduce image size for websites"}</Link></p>
      </section>
    </>
  );
}