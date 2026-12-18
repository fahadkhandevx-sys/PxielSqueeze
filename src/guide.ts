import { site } from "@/config/site";

export const email = site.contactEmail === "contact@example.com"
  ? "fahadkhan.devx@gmail.com" : site.contactEmail;

export const guide = `# PixelSqueeze

> Compress, resize and convert up to 30 JPG, PNG or WebP images at once for free. Images stay in your browser.

## How to use PixelSqueeze

Choose images on the [homepage](https://pixelsqueeze.tech/). Set a target size in KB or adjust quality. If the result is too large, reduce the dimensions. Preview the result and download the files.

## Tools

- [Image size calculator](https://pixelsqueeze.tech/tools/image-size-calculator)
- [Image compressor](https://pixelsqueeze.tech/tools/image-compressor)
- [Resize images](https://pixelsqueeze.tech/tools/resize-image)
- [Convert formats](https://pixelsqueeze.tech/tools/convert-image)
- [All tools](https://pixelsqueeze.tech/tools)

## Guides and support

- [Choosing JPG, PNG or WebP](https://pixelsqueeze.tech/blog/jpg-vs-png-vs-webp)
- [Image optimization guides](https://pixelsqueeze.tech/blog)
- [About PixelSqueeze](https://pixelsqueeze.tech/about)
- [Contact](https://pixelsqueeze.tech/contact) — ${email}
- [Privacy policy](https://pixelsqueeze.tech/privacy-policy)
- [Terms](https://pixelsqueeze.tech/terms-of-service)
- [MCP server card](https://pixelsqueeze.tech/.well-known/mcp/server-card.json) — read-only guide. No image uploads.
`;
