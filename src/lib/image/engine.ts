import { fitDims } from "./utils";
export type Opts = { mime: string; quality: number; maxW?: number; maxH?: number; bg: string; targetKB?: number; maxIter?: number };
export type Result = { blob: Blob; width: number; height: number; origW: number; origH: number; note?: string };

async function encode(bmp: ImageBitmap, w: number, h: number, mime: string, q: number, bg: string) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser.");
  if (mime === "image/jpeg") { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bmp, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, mime, q));
  c.width = c.height = 0;
  // toBlob silently falls back to PNG when a codec is unsupported, so verify.
  if (!blob || blob.type !== mime) throw new Error(`Your browser can't encode ${mime.replace("image/", "").toUpperCase()}. Try another format.`);
  return blob;
}

export async function compress(file: File, o: Opts, signal: AbortSignal): Promise<Result> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error("This image could not be decoded. It may be corrupt.");
  });
  try {
    const origW = bmp.width, origH = bmp.height;
    const { width, height } = fitDims(origW, origH, o.maxW, o.maxH);
    const lossy = o.mime !== "image/png";
    const enc = (w: number, h: number, q: number) => {
      if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
      return encode(bmp, w, h, o.mime, q, o.bg);
    };
    if (!o.targetKB) {
      return { blob: await enc(width, height, o.quality), width, height, origW, origH };
    }
    const target = o.targetKB * 1024, maxIter = o.maxIter ?? 14;
    let iter = 0, met = false, best = { b: null as Blob | null, w: width, h: height };
    for (let s = 0; s < 6 && iter < maxIter && !met; s++) {
      const w = Math.max(1, Math.round(width * 0.85 ** s)), h = Math.max(1, Math.round(height * 0.85 ** s));
      if (!lossy) { const b = await enc(w, h, 1); iter++; best = { b, w, h }; met = b.size <= target; continue; }
      const top = await enc(w, h, o.quality); iter++;
      if (top.size <= target) { best = { b: top, w, h }; met = true; break; }
      const low = await enc(w, h, 0.1); iter++;
      best = { b: low, w, h };
      if (low.size > target) continue;
      let lo = 0.1, hi = o.quality, ok = low;
      for (let i = 0; i < 5; i++) { // binary search for highest quality under target
        const m = (lo + hi) / 2, b = await enc(w, h, m); iter++;
        if (b.size <= target) { ok = b; lo = m; } else hi = m;
      }
      best = { b: ok, w, h }; met = true;
    }
    const note = met ? undefined : lossy
      ? `Could not reach ${o.targetKB}KB within the iteration limit. Try a smaller max width/height.`
      : `PNG is lossless, so ${o.targetKB}KB wasn't reached. Convert to JPEG or WebP, or reduce dimensions.`;
    return { blob: best.b!, width: best.w, height: best.h, origW, origH, note };
  } finally { bmp.close(); }
}
