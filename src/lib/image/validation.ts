import { site } from "@/config/site";
// Sniffs magic bytes; extensions and file.type are not trusted.
export async function validateFile(file: File): Promise<{ ok: true; mime: string } | { ok: false; reason: string }> {
  if (file.size === 0) return { ok: false, reason: "File is empty." };
  if (file.size > site.limits.maxFileMB * 1048576) return { ok: false, reason: `Larger than ${site.limits.maxFileMB} MB limit.` };
  const b = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const ascii = (s: number, e: number) => String.fromCharCode(...b.slice(s, e));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ok: true, mime: "image/jpeg" };
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return { ok: true, mime: "image/png" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ok: true, mime: "image/webp" };
  if (ascii(0, 3) === "GIF") return { ok: false, reason: "GIF is not supported yet (animation would be lost)." };
  if (ascii(4, 8) === "ftyp") return { ok: false, reason: "HEIC/AVIF files are not supported yet." };
  if (/\.svg$/i.test(file.name) || file.type === "image/svg+xml") return { ok: false, reason: "SVG is not supported." };
  return { ok: false, reason: "Unsupported or unrecognized image. Use JPG, PNG or WebP." };
}
