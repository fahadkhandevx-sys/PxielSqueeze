"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, X, Download, Loader2 } from "lucide-react";
import { compress, type Result } from "@/lib/image/engine";
import { validateFile } from "@/lib/image/validation";
import { formatBytes, savings, outName } from "@/lib/image/utils";
import { site } from "@/config/site";
import CompareSlider from "@/components/CompareSlider";
import { track } from "@/lib/analytics";
import type { Tool } from "@/config/tools";

type Item = { id: string; file: File; srcUrl: string; status: "queued" | "working" | "done" | "error"; res?: Result; url?: string; msg?: string };
const btn = "rounded-md px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50";
const field = "w-full rounded-md border border-neutral-300 bg-transparent px-2 py-1.5 text-sm dark:border-neutral-700";

export default function Compressor({ tool }: { tool: Tool }) {
  const [items, setItems] = useState<Item[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [fmt, setFmt] = useState(tool.format ?? "original");
  const [q, setQ] = useState(80);
  const [maxW, setMaxW] = useState("");
  const [maxH, setMaxH] = useState("");
  const [target, setTarget] = useState(tool.targetKB ? String(tool.targetKB) : "");
  const [bg, setBg] = useState("#ffffff");
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  useEffect(() => {
    const context = (navigator as Navigator & {
      modelContext?: {
        registerTool(tool: object, options?: { signal: AbortSignal }): void;
        unregisterTool?(name: string): void;
      };
    }).modelContext;
    if (!context?.registerTool) return;

    const controller = new AbortController();
    const name = "pixelsqueeze_set_target_size";
    try {
      context.registerTool({
        name,
        description: "Set the target size in KB per image for the next PixelSqueeze compression. Does not select, upload, compress or download files.",
        inputSchema: {
          type: "object",
          properties: { targetKB: { type: "integer", minimum: 1, maximum: 25600 } },
          required: ["targetKB"],
          additionalProperties: false,
        },
        async execute({ targetKB }: { targetKB: number }) {
          const valid = Number.isInteger(targetKB) && targetKB >= 1 && targetKB <= 25600;
          if (valid) setTarget(String(targetKB));
          return { isError: !valid, content: [{ type: "text", text: valid
            ? `Target set to ${targetKB} KB per image. Review settings before compressing.`
            : "Enter a whole number from 1 to 25600 KB." }] };
        },
      }, { signal: controller.signal });
    } catch (error) {
      console.warn("PixelSqueeze WebMCP registration failed", error);
      return;
    }
    return () => {
      if (context.unregisterTool) context.unregisterTool(name);
      else controller.abort();
    };
  }, []);
  const ac = useRef<AbortController | null>(null);
  const all = useRef<Item[]>([]);
  all.current = items;
  useEffect(() => () => all.current.forEach((i) => { URL.revokeObjectURL(i.srcUrl); if (i.url) URL.revokeObjectURL(i.url); }), []);

  const patch = (id: string, p: Partial<Item>) => setItems((l) => l.map((i) => (i.id === id ? { ...i, ...p } : i)));
  const drop = (i: Item) => { URL.revokeObjectURL(i.srcUrl); if (i.url) URL.revokeObjectURL(i.url); };

  async function add(files: FileList | File[]) {
    const errs: string[] = [], next: Item[] = [];
    for (const f of Array.from(files)) {
      if (all.current.length + next.length >= site.limits.maxFiles) { errs.push(`Limit of ${site.limits.maxFiles} images reached.`); break; }
      const v = await validateFile(f);
      if (!v.ok) { errs.push(`${f.name}: ${v.reason}`); continue; }
      next.push({ id: crypto.randomUUID(), file: f, srcUrl: URL.createObjectURL(f), status: "queued" });
    }
    setErrors(errs);
    setItems((l) => [...l, ...next]);
  }
  function remove(id: string) { const i = items.find((x) => x.id === id); if (i) drop(i); setItems((l) => l.filter((x) => x.id !== id)); }
  function clear() { items.forEach(drop); setItems([]); setErrors([]); }

  async function run() {
    const ctl = new AbortController(); ac.current = ctl; setBusy(true);
    for (const it of [...all.current]) { // sequential to protect memory
      if (ctl.signal.aborted) break;
      if (it.url) URL.revokeObjectURL(it.url);
      patch(it.id, { status: "working", url: undefined, res: undefined, msg: undefined });
      try {
        const mime = fmt === "original" ? it.file.type || "image/jpeg" : fmt;
        const res = await compress(it.file, {
          mime, quality: q / 100, bg, maxW: Number(maxW) || undefined, maxH: Number(maxH) || undefined,
          targetKB: Number(target) || undefined,
        }, ctl.signal);
        patch(it.id, { status: "done", res, url: URL.createObjectURL(res.blob) });
        track("compress_success", { tool: tool.slug, format: res.blob.type });
      } catch (e) {
        const err = e as Error;
        patch(it.id, { status: err.name === "AbortError" ? "queued" : "error", msg: err.name === "AbortError" ? undefined : err.message });
      }
    }
    setBusy(false);
  }

  async function zip() {
    const JSZip = (await import("jszip")).default, z = new JSZip(), used = new Set<string>();
    for (const i of items) if (i.res) {
      let n = outName(i.file.name, i.res.blob.type), k = 1;
      while (used.has(n)) n = n.replace(/(\.\w+)$/, `-${k++}$1`);
      used.add(n); z.file(n, i.res.blob);
    }
    const url = URL.createObjectURL(await z.generateAsync({ type: "blob" }));
    const a = document.createElement("a"); a.href = url; a.download = "optimized-images.zip"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const done = items.filter((i) => i.status === "done");
  const finished = items.filter((i) => i.status === "done" || i.status === "error").length;
  const pngOut = fmt === "png" || fmt === "image/png";

  return (
    <section aria-label="Image tool" className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <label
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed p-10 text-center ${drag ? "border-blue-600 bg-blue-50 dark:bg-blue-950" : "border-neutral-300 dark:border-neutral-700"}`}>
        <Upload aria-hidden className="h-8 w-8" />
        <span className="font-medium">Drag and drop images here, or select images</span>
        <span className="text-sm text-neutral-500">JPG, PNG, WebP · up to {site.limits.maxFileMB} MB each · {site.limits.maxFiles} images max</span>
        <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only"
          onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ""; }} />
      </label>
      <p className="mt-2 text-xs text-neutral-500">Your images are processed directly in your browser. They are not uploaded to our servers. Metadata such as EXIF is removed during processing.</p>
      {errors.length > 0 && <ul role="alert" className="mt-3 list-disc pl-5 text-sm text-red-600">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <label className="text-sm">Output format
          <select className={field} value={fmt} onChange={(e) => setFmt(e.target.value)}>
            <option value="original">Same as original</option><option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG</option><option value="image/webp">WebP</option>
          </select></label>
        <label className="text-sm">Quality: {pngOut ? "n/a (PNG is lossless)" : `${q}%`}
          <input type="range" min={10} max={100} value={q} disabled={pngOut} onChange={(e) => setQ(+e.target.value)} className="w-full" /></label>
        <label className="text-sm">Max width (px)<input className={field} inputMode="numeric" value={maxW} onChange={(e) => setMaxW(e.target.value.replace(/\D/g, ""))} placeholder="Original" /></label>
        <label className="text-sm">Max height (px)<input className={field} inputMode="numeric" value={maxH} onChange={(e) => setMaxH(e.target.value.replace(/\D/g, ""))} placeholder="Original" /></label>
        <label className="text-sm">Target size (KB)<input className={field} inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value.replace(/\D/g, ""))} placeholder="None" /></label>
        <label className="text-sm">JPEG background (for transparency)<input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="block h-8 w-full" /></label>
        <div className="col-span-2 flex items-end gap-2">
          {[["Low size", 50], ["Balanced", 80], ["High quality", 92]].map(([l, v]) => (
            <button key={l} type="button" onClick={() => setQ(v as number)} className={`${btn} border border-neutral-300 dark:border-neutral-700`}>{l}</button>))}
          {tool.mode === "resize" && [1920, 1280, 800].map((w) => <button key={w} type="button" onClick={() => setMaxW(String(w))} className={`${btn} border border-neutral-300 dark:border-neutral-700`}>{w}px wide</button>)}
          {[100, 200, 500].map((k) => <button key={k} type="button" onClick={() => setTarget(String(k))} className={`${btn} border border-neutral-300 dark:border-neutral-700`}>{k}KB</button>)}
        </div>
      </div>

      {items.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!busy ? <button onClick={run} className={`${btn} bg-blue-600 text-white`}>Process {items.length} image{items.length > 1 ? "s" : ""}</button>
            : <button onClick={() => ac.current?.abort()} className={`${btn} bg-red-600 text-white`}>Cancel</button>}
          {done.length > 1 && <button onClick={zip} className={`${btn} border border-neutral-300 dark:border-neutral-700`}>Download all (ZIP)</button>}
          <button onClick={clear} disabled={busy} className={`${btn} border border-neutral-300 dark:border-neutral-700`}>Clear all</button>
          <progress className="ml-auto w-40" value={finished} max={items.length} aria-label="Overall progress" />
        </div>
      )}
      <p className="sr-only" role="status" aria-live="polite">{finished} of {items.length} images processed</p>
      {items.length === 0 && <p className="mt-4 text-sm text-neutral-500">No images yet. Add some to get started.</p>}

      <ul className="mt-4 space-y-3">
        {items.map((i) => {
          const r = i.res, s = r ? savings(i.file.size, r.blob.size) : 0;
          return (
            <li key={i.id} className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
              <div className="flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.url ?? i.srcUrl} alt={`Preview of ${i.file.name}`} className="h-20 w-20 rounded object-cover" />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate font-medium">{i.file.name}</p>
                  <p className="text-neutral-500">Original: {formatBytes(i.file.size)}{r && ` · ${r.origW}×${r.origH}px`}</p>
                  {i.status === "working" && <p className="flex items-center gap-1"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Processing…</p>}
                  {i.status === "error" && <p role="alert" className="text-red-600">{i.msg}</p>}
                  {r && <>
                    <p>Result: {formatBytes(r.blob.size)} · {r.width}×{r.height}px · {r.blob.type.replace("image/", "").toUpperCase()} ·{" "}
                      <strong>{s >= 0 ? `${s.toFixed(1)}% smaller` : `${Math.abs(s).toFixed(1)}% larger`}</strong></p>
                    {s < 0 && <p className="text-amber-600">The result is larger than the original. This image or format may not benefit from compression; try JPEG/WebP, a lower quality, or a smaller size.</p>}
                    {r.note && <p className="text-amber-600">{r.note}</p>}
                    <CompareSlider before={i.srcUrl} after={i.url!} /></>}
                </div>
                <div className="flex flex-col gap-2">
                  {i.url && r && <a href={i.url} download={outName(i.file.name, r.blob.type)} onClick={() => track("download", { tool: tool.slug })} className={`${btn} flex items-center gap-1 bg-blue-600 text-white`}><Download className="h-4 w-4" aria-hidden />Download</a>}
                  <button onClick={() => remove(i.id)} disabled={busy} aria-label={`Remove ${i.file.name}`} className={`${btn} border border-neutral-300 dark:border-neutral-700`}><X className="h-4 w-4" aria-hidden /></button>
                </div>
              </div>
            </li>);
        })}
      </ul>
    </section>
  );
}
