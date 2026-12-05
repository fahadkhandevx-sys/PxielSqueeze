export type Tool = {
  slug: string; title: string; h1: string; description: string; intro: string;
  mode: "compress" | "resize" | "convert";
  format?: string; targetKB?: number;
};
export const tools: Tool[] = [
  { slug: "image-compressor", title: "Free Online Image Compressor – Compress Images Without Uploading", h1: "Free Online Image Compressor",
    description: "Compress JPG, PNG and WebP images online for free. Reduce file sizes, resize and convert formats directly in your browser.",
    intro: "Compress several images at once, tune quality, set a maximum size and download them individually or as a ZIP.", mode: "compress" },
  { slug: "compress-jpg", title: "Compress JPG Images Online – Free JPEG Compressor", h1: "Compress JPG Images", format: "image/jpeg",
    description: "Reduce JPG and JPEG file sizes in your browser with an adjustable quality slider.",
    intro: "JPEG is lossy, so quality directly trades against file size. Around 70–85% is usually a good balance for photos.", mode: "compress" },
  { slug: "compress-png", title: "Compress PNG Images Online – Free PNG Compressor", h1: "Compress PNG Images", format: "image/png",
    description: "Shrink PNG files in your browser. PNG stays lossless, so savings come mainly from resizing.",
    intro: "PNG is lossless, so the quality slider does not apply. To get much smaller files, reduce dimensions or convert to WebP.", mode: "compress" },
  { slug: "compress-webp", title: "Compress WebP Images Online – Free WebP Compressor", h1: "Compress WebP Images", format: "image/webp",
    description: "Compress WebP images in your browser, if your browser supports encoding WebP.",
    intro: "WebP usually gives smaller files than JPEG or PNG at similar visual quality.", mode: "compress" },
  { slug: "resize-image", title: "Resize Image Online – Free Image Resizer", h1: "Resize Images",
    description: "Resize images to a maximum width and height while keeping the aspect ratio. Runs in your browser.",
    intro: "Set a maximum width and/or height. Images are only ever scaled down, never enlarged.", mode: "resize" },
  { slug: "convert-image", title: "Convert Image Format Online – JPG, PNG, WebP", h1: "Convert Image Format", format: "image/webp",
    description: "Convert images between JPEG, PNG and WebP in your browser.",
    intro: "Pick an output format. Transparent images converted to JPEG get the background color you choose (white by default).", mode: "convert" },
  { slug: "compress-image-to-100kb", title: "Compress Image to 100KB Online", h1: "Compress Image to 100KB", targetKB: 100, format: "image/jpeg",
    description: "Reduce an image to about 100KB in your browser. Shows the actual size achieved.",
    intro: "Useful for forms and uploads with a 100KB limit. We search for the best quality that fits, then shrink dimensions if needed.", mode: "compress" },
  { slug: "compress-image-to-200kb", title: "Compress Image to 200KB Online", h1: "Compress Image to 200KB", targetKB: 200, format: "image/jpeg",
    description: "Reduce an image to about 200KB in your browser. Shows the actual size achieved.",
    intro: "Useful for uploads with a 200KB limit. Results always report the real output size.", mode: "compress" },
  { slug: "compress-image-to-500kb", title: "Compress Image to 500KB Online", h1: "Compress Image to 500KB", targetKB: 500, format: "image/jpeg",
    description: "Reduce an image to about 500KB in your browser. Shows the actual size achieved.",
    intro: "A good fit for web and email limits. Results always report the real output size.", mode: "compress" },
];
