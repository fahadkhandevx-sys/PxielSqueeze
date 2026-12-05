import type { Metadata } from "next";
import Link from "next/link";
import Compressor from "@/components/Compressor";
import { tools } from "@/config/tools";

export const metadata: Metadata = {
  title: { absolute: tools[0].title }, description: tools[0].description, alternates: { canonical: "/" },
};
const faqs = [
  ["Are my images uploaded?", "No. Compression runs in your browser using the Canvas API; your images are not sent to our servers."],
  ["Which formats work?", "JPG, PNG and WebP. WebP output depends on your browser's encoder; we tell you if it's unavailable."],
  ["Why did my PNG barely shrink?", "PNG is lossless. To save more, reduce its dimensions or convert it to WebP or JPEG."],
];
export default function Home() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Compress Images Online for Free</h1>
      <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">Reduce JPG, PNG and WebP file sizes, resize and convert formats, all privately in your browser.</p>
      <div className="mt-6"><Compressor tool={tools[0]} /></div>
      <h2 className="mt-12 text-2xl font-semibold">More tools</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {tools.slice(1).map((t) => <li key={t.slug}><Link className="text-blue-700 underline dark:text-blue-400" href={`/tools/${t.slug}`}>{t.h1}</Link></li>)}
      </ul>
      <h2 className="mt-12 text-2xl font-semibold">FAQ</h2>
      {faqs.map(([q, a]) => <div key={q} className="mt-3"><h3 className="font-medium">{q}</h3><p className="text-neutral-600 dark:text-neutral-400">{a}</p></div>)}
    </>
  );
}
