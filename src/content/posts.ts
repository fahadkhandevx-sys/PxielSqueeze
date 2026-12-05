export type Post = { slug: string; title: string; description: string; updated: string; sections: { h: string; p: string[] }[]; tools: string[] };
export const posts: Post[] = [
  { slug: "jpg-vs-png-vs-webp", title: "JPG vs PNG vs WebP: Which Image Format Should You Use?", updated: "2026-12-05",
    description: "A practical comparison of JPG, PNG and WebP: compression type, transparency, browser support and when to pick each.",
    tools: ["convert-image", "image-compressor"],
    sections: [
      { h: "The short answer", p: ["Use JPEG for photographs when you don't need transparency, PNG for graphics that need exact pixels or transparency, and WebP when you want smaller files and your audience uses modern browsers. WebP is supported by all current major browsers."] },
      { h: "JPG (JPEG)", p: ["JPEG uses lossy compression: it discards detail the eye is less likely to notice. This works very well for photos with smooth gradients and many colors, and the quality setting lets you trade size for fidelity.", "It doesn't support transparency, and repeated re-saving of the same file gradually adds visible artifacts. Keep your original and export from it."] },
      { h: "PNG", p: ["PNG is lossless, so every pixel is preserved, and it supports transparency. That makes it good for logos, screenshots, line art and text, where JPEG tends to produce blurry edges.", "Because it's lossless, a quality slider doesn't shrink it the way it does a JPEG. Photos saved as PNG are often several times larger than the same photo as JPEG or WebP."] },
      { h: "WebP", p: ["WebP can be lossy or lossless and supports transparency, so it can replace both JPEG and PNG in many cases. At comparable visual quality it is commonly smaller, though the saving varies by image, so check the actual result.", "Very old browsers and some email clients and older software can't open it, so keep a JPEG or PNG fallback where compatibility matters."] },
      { h: "Quick decision guide", p: ["Photo for a website: WebP, or JPEG as a fallback. Logo or UI graphic with transparency: PNG or lossless WebP. Screenshot with text: PNG. Image for an upload form that only accepts JPG: JPEG."] },
    ] },
  { slug: "how-to-compress-images", title: "How to Compress Images Without Noticeable Quality Loss", updated: "2026-12-05",
    description: "Practical steps to shrink image files while keeping them looking good: resize first, pick the right format and tune quality.",
    tools: ["image-compressor", "resize-image"],
    sections: [
      { h: "1. Resize before you compress", p: ["Most size problems come from dimensions, not quality. A 4000-pixel-wide photo shown in a 800-pixel column wastes a lot of data. Resize to roughly the largest size it will be displayed at; allow about twice that for high-density screens."] },
      { h: "2. Choose the right format", p: ["Photos compress best as JPEG or WebP. Graphics with flat colors or transparency suit PNG or lossless WebP. Converting a photo from PNG to JPEG or WebP is often the single biggest saving."] },
      { h: "3. Tune quality by eye", p: ["For lossy formats, quality somewhere around 70 to 85 percent often looks nearly identical to the original at normal viewing size, but this depends on the image. Use the before-and-after slider to inspect detail such as faces, text edges and skies, then lower the setting until you notice a difference and step back up."] },
      { h: "4. Avoid compressing repeatedly", p: ["Each lossy save discards more detail. Always compress from the original file rather than from an already-compressed copy."] },
      { h: "5. Know what gets removed", p: ["Re-encoding in the browser usually drops metadata such as EXIF data (camera details, location). That reduces size and can help privacy, but also removes information you may want to keep."] },
    ] },
  { slug: "how-to-reduce-image-size", title: "How to Reduce Image File Size for Websites", updated: "2026-12-05",
    description: "How to cut image weight on a website: right-size, modern formats, responsive images, lazy loading and avoiding layout shift.",
    tools: ["compress-image-to-200kb", "convert-image"],
    sections: [
      { h: "Why image size matters", p: ["Images are often the heaviest part of a page, so they strongly affect load time and the Largest Contentful Paint metric, which Google recommends keeping at 2.5 seconds or less."] },
      { h: "Right-size and compress", p: ["Export images at the dimensions they're displayed, then compress. If a form or CMS asks for a maximum such as 200 KB, set a target size and check the actual result, since some images can't reach a very small target without visible quality loss."] },
      { h: "Use modern formats", p: ["Serve WebP where possible, with a JPEG or PNG fallback through the picture element if you need broad compatibility."] },
      { h: "Responsive images and lazy loading", p: ["Use srcset and sizes so phones download smaller files than desktops, and add loading=\"lazy\" to images below the fold. Don't lazy-load your main above-the-fold image, since that can delay LCP."] },
      { h: "Prevent layout shift", p: ["Set width and height attributes (or an aspect ratio) on every image so the browser reserves space before it loads. This helps keep Cumulative Layout Shift low."] },
    ] },
];
