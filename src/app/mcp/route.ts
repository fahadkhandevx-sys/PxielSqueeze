import card from "../../../public/.well-known/mcp/server-card.json";
import { guide } from "@/guide";

const resource = {
  name: "PixelSqueeze guide",
  uri: "https://pixelsqueeze.tech/llms.txt",
  mimeType: "text/plain",
};

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== "https://pixelsqueeze.tech") return new Response(null, { status: 403 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > 65536)
    return new Response(null, { status: 413 });

  const rpc = await request.json().catch(() => undefined);
  const id = typeof rpc?.id === "string" || typeof rpc?.id === "number" ? rpc.id : null;
  const envelope = { jsonrpc: "2.0", id };
  const ok = (result: unknown) => Response.json({ ...envelope, result });
  const fail = (code: number, message: string, status = 200) =>
    Response.json({ ...envelope, error: { code, message } }, { status });

  if (rpc === undefined) return fail(-32700, "Parse error", 400);
  if (rpc?.jsonrpc !== "2.0") return fail(-32600, "Invalid request", 400);
  if (typeof rpc.method !== "string" || id === null) {
    if ((rpc.id === undefined && typeof rpc.method === "string") ||
        (id !== null && ("result" in rpc || "error" in rpc)))
      return new Response(null, { status: 202 });
    return fail(-32600, "Invalid request", 400);
  }
  switch (rpc.method) {
    case "initialize": {
      const { protocolVersion, capabilities, serverInfo } = card;
      return ok({ protocolVersion, capabilities, serverInfo });
    }
    case "ping": return ok({});
    case "resources/list": return ok({ resources: [resource] });
    case "resources/templates/list": return ok({ resourceTemplates: [] });
    case "resources/read":
      if (rpc.params?.uri !== resource.uri) return fail(-32002, "Resource not found");
      return ok({ contents: [{ uri: resource.uri, mimeType: resource.mimeType, text: guide }] });
    default: return fail(-32601, "Method not found");
  }
}
