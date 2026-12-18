import type { Metadata } from "next";
import { site } from "@/config/site";
export const metadata: Metadata = {
  "title": "Privacy Policy",
  "description": "Read how PixelSqueeze handles images and website data, what stays in your browser and how to contact the operator about privacy.",
  "alternates": {
    "canonical": "/privacy-policy"
  },
  "openGraph": {
    "title": "Privacy Policy",
    "description": "Read how PixelSqueeze handles images and website data, what stays in your browser and how to contact the operator about privacy.",
    "url": "/privacy-policy",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Privacy Policy",
    "description": "Read how PixelSqueeze handles images and website data, what stays in your browser and how to contact the operator about privacy."
  }
};
export default function Page() {
  return (<div className="max-w-3xl space-y-3 leading-relaxed"><h1 className="text-3xl font-bold">Privacy Policy</h1><p><strong>Your images.</strong> Image processing happens in your browser. Your images are not uploaded to our servers, stored, or shared. Closing the page discards them.</p><p><strong>Metadata.</strong> Processing re-encodes images and typically removes metadata such as EXIF data.</p><p><strong>Analytics.</strong> {site.gaId ? "We use Google Analytics 4 to count page views and tool usage (for example, which tool was used and the output format). We never send filenames or image content." : "Analytics are currently not enabled."}</p><p><strong>Advertising.</strong> {site.adsEnabled ? "This site shows Google AdSense ads, which may use cookies to personalize ads. You can manage ad personalization in your Google ad settings." : "This site currently shows no ads. If ads are added, this policy will be updated."}</p><p><strong>Server logs.</strong> Our hosting provider may keep standard server logs (such as IP address and requested page) for security and operations.</p><p><strong>Contact.</strong> Questions: {site.contactEmail}. Operator: {site.legalName}.</p><p className="text-sm text-neutral-500">Last updated 2026-12-05.</p></div>);
}
