import type { Metadata } from "next";
import { site } from "@/config/site";
export const metadata: Metadata = {
  "title": "Contact and Support",
  "description": "Report a compression issue, suggest an image tool or send feedback to PixelSqueeze. Learn which details help reproduce a problem.",
  "alternates": {
    "canonical": "/contact"
  },
  "openGraph": {
    "title": "Contact and Support",
    "description": "Report a compression issue, suggest an image tool or send feedback to PixelSqueeze. Learn which details help reproduce a problem.",
    "url": "/contact",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Contact and Support",
    "description": "Report a compression issue, suggest an image tool or send feedback to PixelSqueeze. Learn which details help reproduce a problem."
  }
};
export default function Page() {
  return (<div className="max-w-3xl space-y-3 leading-relaxed"><h1 className="text-3xl font-bold">Contact</h1><p>For questions, bug reports or feedback, email <a className="underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p><p className="text-sm text-neutral-500">For a bug report, include the tool name, browser, input format and the result you expected. Leave private photos and documents out of your email.</p></div>);
}
