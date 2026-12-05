import type { Metadata } from "next";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "Contact", description: "How to contact us about this site.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (<div className="max-w-3xl space-y-3 leading-relaxed"><h1 className="text-3xl font-bold">Contact</h1><p>For questions, bug reports or feedback, email <a className="underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p><p className="text-sm text-neutral-500">Set NEXT_PUBLIC_CONTACT_EMAIL to your real address before launch.</p></div>);
}
