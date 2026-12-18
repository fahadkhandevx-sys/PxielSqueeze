import type { Metadata } from "next";
import { site } from "@/config/site";
export const metadata: Metadata = {
  "title": "About PixelSqueeze",
  "description": "Learn who built PixelSqueeze and how its free image compressor, resizer and converter process files locally in your browser.",
  "alternates": {
    "canonical": "/about"
  },
  "openGraph": {
    "title": "About PixelSqueeze",
    "description": "Learn who built PixelSqueeze and how its free image compressor, resizer and converter process files locally in your browser.",
    "url": "/about",
    "siteName": "PixelSqueeze",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "About PixelSqueeze",
    "description": "Learn who built PixelSqueeze and how its free image compressor, resizer and converter process files locally in your browser."
  }
};
export default function Page() {
  return (
    <div className="max-w-3xl space-y-3 leading-relaxed">
      <h1 className="text-3xl font-bold">About {site.name}</h1>
      <p>{site.name} is a free set of image tools: compress, resize and convert JPG, PNG and WebP files. Everything runs in your browser, so your images are not uploaded to a server.</p>
      <p>It is built and maintained by {site.legalName}, an independent developer. I made it to be a simple, fast alternative to tools that upload your files or bury the controls under clutter.</p>
      <p>Found a bug or have a suggestion? Email <a className="underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
    </div>
  );
}