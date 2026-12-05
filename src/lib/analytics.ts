// Never pass filenames or image data here; only coarse, non-identifying values.
export function track(name: string, params: Record<string, string | number> = {}) {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (g) g("event", name, params);
}
