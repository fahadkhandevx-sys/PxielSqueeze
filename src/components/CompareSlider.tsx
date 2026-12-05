"use client";
import { useState } from "react";
export default function CompareSlider({ before, after }: { before: string; after: string }) {
  const [p, setP] = useState(50);
  return (
    <div className="mt-2 max-w-md">
      <div className="relative overflow-hidden rounded">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt="Optimized version" className="block w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt="Original version" className="absolute inset-0 h-full w-full object-fill" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }} />
        <div aria-hidden className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${p}%` }} />
      </div>
      <label className="mt-1 block text-xs">Original ← drag → Optimized
        <input type="range" min={0} max={100} value={p} onChange={(e) => setP(+e.target.value)} className="w-full" aria-label="Comparison position" /></label>
    </div>
  );
}
