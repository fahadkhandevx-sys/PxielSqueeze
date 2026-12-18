import type { Metadata } from "next";
import { site } from "@/config/site";
export const metadata: Metadata = {
  "title": "Terms of Service",
  "description": "Review the terms for using PixelSqueeze image tools, including permitted use, responsibility for original files and output limitations.",
  "alternates": {
    "canonical": "/terms-of-service"
  },
  "openGraph": {
    "title": "Terms of Service",
    "description": "Review the terms for using PixelSqueeze image tools, including permitted use, responsibility for original files and output limitations.",
    "url": "/terms-of-service",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Terms of Service",
    "description": "Review the terms for using PixelSqueeze image tools, including permitted use, responsibility for original files and output limitations."
  }
};
export default function Page() {
  return (<div className="max-w-3xl space-y-3 leading-relaxed"><h1 className="text-3xl font-bold">Terms of Service</h1><p>By using {site.name} you agree to these terms. The tools are provided free and "as is", without warranties. Results may vary and we do not guarantee any specific file size or quality.</p><p>You are responsible for having the right to process the images you use. Keep a copy of your originals; we cannot recover files for you because we never receive them.</p><p>Do not misuse the site, attempt to disrupt it, or use it for unlawful purposes. We may change or discontinue the service at any time.</p><p>Contact: {site.contactEmail}. Operator: {site.legalName}.</p></div>);
}
