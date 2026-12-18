import Link from "next/link";
import Calculator from "./Calculator";

const title = "Image Size Calculator for Upload Limits";
const description = "Enter your image size and upload limit in KB to calculate how many kilobytes and what percentage to remove. No file needed.";
const url = "https://pixelsqueeze.tech/tools/image-size-calculator";
export const metadata = { title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: "PixelSqueeze" },
  twitter: { card: "summary", title, description } };

export default function Page() {
  const schema = { "@context":"https://schema.org", "@type":"WebApplication", name:title,
    description, url, applicationCategory:"UtilitiesApplication", operatingSystem:"Any",
    isAccessibleForFree:true, offers:{"@type":"Offer", price:"0", priceCurrency:"USD"} };
  return <article className="max-w-3xl space-y-4 leading-7">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href="/tools">Tools</Link> / Calculator</nav>
    <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
    <p>How much smaller does your image need to be? Enter both sizes in KB. For decimal units, multiply MB by 1,000 first.</p>
    <Calculator />
    <h2 className="text-xl font-semibold">How to calculate the reduction</h2>
    <p>Subtract the limit from the original file size. Divide the difference by the original size and multiply by 100. For a 1,200 KB photo and a 200 KB limit, you need to remove 1,000 KB, or about 83.3%.</p>
    <table className="w-full text-left tabular-nums">
      <caption className="pb-2 text-left font-semibold">Example targets for a 1,200 KB photo</caption>
      <thead><tr><th>Target</th><th>Remove</th><th>Reduction</th></tr></thead>
      <tbody>{[100,200,500].map(n=><tr key={n} className="border-t"><td className="py-2"><Link className="underline" href={`/tools/compress-image-to-${n}kb`}>{n} KB</Link></td><td>{1200-n} KB</td><td>{((1-n/1200)*100).toFixed(1)}%</td></tr>)}</tbody>
    </table>
    <h2 className="text-xl font-semibold">How to reach the target</h2>
    <p>A percentage reduction in bytes does not translate directly to a quality slider setting. Set a target in the <Link className="underline" href="/tools/image-compressor">image compressor</Link> and check the exported size. If fine detail looks blurry, try <Link className="underline" href="/tools/resize-image">resizing the image</Link> to the dimensions the form requires before compressing again.</p>
  </article>;
}
