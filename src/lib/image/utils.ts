export const savings = (orig: number, out: number) => (orig > 0 ? ((orig - out) / orig) * 100 : 0);
export function formatBytes(b: number) {
  if (b < 1024) return `${b} B`;
  if (b < 1048576) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1048576).toFixed(2)} MB`;
}
export function fitDims(w: number, h: number, maxW?: number, maxH?: number) {
  const s = Math.min(1, maxW ? maxW / w : 1, maxH ? maxH / h : 1);
  return { width: Math.max(1, Math.round(w * s)), height: Math.max(1, Math.round(h * s)) };
}
export const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const outName = (name: string, mime: string) => `${name.replace(/\.[^.]+$/, "")}-optimized.${EXT[mime] ?? "img"}`;
