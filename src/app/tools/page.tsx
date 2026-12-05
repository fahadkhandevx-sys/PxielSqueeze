import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/config/tools";
export const metadata: Metadata = { title: "All Image Tools", description: "Free browser-based tools to compress, resize and convert images.", alternates: { canonical: "/tools" } };
export default function Tools() {
  return (<><h1 className="text-3xl font-bold">All Image Tools</h1>
    <ul className="mt-4 space-y-3">{tools.map((t) => <li key={t.slug}><Link className="font-medium text-blue-700 underline dark:text-blue-400" href={`/tools/${t.slug}`}>{t.h1}</Link><p className="text-sm text-neutral-600 dark:text-neutral-400">{t.description}</p></li>)}</ul></>);
}
