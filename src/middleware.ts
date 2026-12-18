import { NextRequest, NextResponse } from "next/server";
import { guide } from "./guide";

export const config = { matcher: "/" };

export function middleware(request: NextRequest) {
  const quality = (type: string) => {
    for (const range of (request.headers.get("accept") || "").toLowerCase().split(",")) {
      const [mime, ...params] = range.trim().split(/\s*;\s*/);
      if (mime === type) return Number(params.find(p => p.startsWith("q="))?.slice(2) ?? 1);
    }
    return 0;
  };
  const md = quality("text/markdown");
  const response = md > 0 && md >= quality("text/html") &&
    ["GET", "HEAD"].includes(request.method) && !request.headers.has("rsc")
    ? new NextResponse(guide, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
    : NextResponse.next();
  response.headers.set("Link", '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"');
  response.headers.set("Vary", "Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch");
  return response;
}
