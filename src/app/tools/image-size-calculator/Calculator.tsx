"use client";
import { useState } from "react";

export default function Calculator() {
  const [size, setSize] = useState("1200");
  const [limit, setLimit] = useState("200");
  const a = Number(size), b = Number(limit);
  const valid = a > 0 && b > 0 && Number.isFinite(a + b);
  return <section aria-label="Calculate size reduction" className="my-6 rounded-xl border border-neutral-300 p-5 dark:border-neutral-700">
    <div className="grid gap-4 sm:grid-cols-2">
      <label>Original size (KB)
        <input className="mt-1 w-full rounded border bg-transparent p-3" type="number" min="0" step="any" value={size} onChange={e => setSize(e.target.value)} />
      </label>
      <label>Upload limit (KB)
        <input className="mt-1 w-full rounded border bg-transparent p-3" type="number" min="0" step="any" value={limit} onChange={e => setLimit(e.target.value)} />
      </label>
    </div>
    <output className="mt-4 block text-xl font-semibold" aria-live="polite">
      {!valid ? "Enter two positive sizes." : a <= b ? "Your image already fits the limit." :
        <>Remove {(a-b).toLocaleString("en-US",{maximumSignificantDigits:6})} KB (about {((1-b/a)*100).toFixed(1)}%).</>}
    </output>
  </section>;
}
