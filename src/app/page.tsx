import { email } from "@/guide";
import type { Metadata } from "next";
import Link from "next/link";
import Compressor from "@/components/Compressor";
import { tools } from "@/config/tools";



const url = "https://pixelsqueeze.tech/";
const title = "Free Image Compressor for JPG, PNG & WebP | PixelSqueeze";
const description = "Compress up to 30 images in your browser without uploading them. Set a target size in KB, resize photos or convert JPG, PNG and WebP for free.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "PixelSqueeze", type: "website" },
  twitter: { card: "summary", title, description }
};

export const dynamic = "force-dynamic";

const publisher = { "@id": url+"#organization" };
const data = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", ...publisher, name: "PixelSqueeze", url, email, description,
      sameAs: ["https://github.com/fahadkhandevx-sys/PxielSqueeze"] },
    { "@type": "WebSite", publisher, "@id": url+"#site", name: "PixelSqueeze", url },
    { "@type": "WebApplication", name: "PixelSqueeze Image Compressor",
      url, description, publisher, isPartOf: { "@id": url+"#site" },
      applicationCategory: "MultimediaApplication", operatingSystem: "Any",
      isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
  ]
};

function CompressorGuide() {
  return <section className="mt-12 max-w-3xl space-y-4 leading-7" aria-labelledby="compression-guide">

    <h2 className="text-2xl font-semibold" id="compression-guide">How to compress an image to a file size limit</h2>
    <ol className="list-decimal space-y-2 pl-6">
      <li>Select up to 30 JPG, PNG or WebP files, each up to 25 MB.</li>
      <li>For a photo, try JPEG at 80% quality. For a logo with a transparent background, choose PNG or WebP.</li>
      <li>Enter the limit in Target size (KB). Check the result before downloading. If it’s still too large, reduce the maximum width or height and try again.</li>
    </ol>
    <h3 className="text-lg font-semibold">What if a form requires a JPG under 200 KB?</h3>
    <p>Choose JPEG and set the target to 190 KB to leave a little room. If the form also specifies pixel dimensions, keep those dimensions and lower quality first. Zoom in to check that small text remains readable.</p>
    <p>Keep the original if you need its camera metadata. For more help, see <Link className="underline text-blue-700 dark:text-blue-400" href="/blog/jpg-vs-png-vs-webp">how JPG, PNG and WebP compare</Link> or <Link className="underline text-blue-700 dark:text-blue-400" href="/blog/how-to-reduce-image-size">how to reduce image size</Link>.</p>
  </section>;
}
const faqs = [
  ["Are my images uploaded?", "No. Compression runs in your browser using the Canvas API; your images are not sent to our servers."],
  ["Which formats work?", "JPG, PNG and WebP. WebP output depends on your browser's encoder; we tell you if it's unavailable."],
  ["Why did my PNG barely shrink?", "PNG is lossless. To save more, reduce its dimensions or convert it to WebP or JPEG."],
];
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}} />
      <h1 className="text-4xl font-bold tracking-tight">Compress Images Online for Free</h1>
      <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">Reduce JPG, PNG and WebP file sizes, resize and convert formats, all privately in your browser.</p>
      <div className="mt-6"><Compressor tool={tools[0]} /></div>
      <h2 className="mt-12 text-2xl font-semibold">More tools</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {tools.slice(1).map((t) => <li key={t.slug}><Link className="text-blue-700 underline dark:text-blue-400" href={`/tools/${t.slug}`}>{t.h1}</Link></li>)}
      </ul>
      <CompressorGuide />
      <h2 className="mt-12 text-2xl font-semibold">FAQ</h2>
      {faqs.map(([q, a]) => <div key={q} className="mt-3"><h3 className="font-medium">{q}</h3><p className="text-neutral-600 dark:text-neutral-400">{a}</p></div>)}
    </>
  );
}
