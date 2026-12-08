import { parseRequest } from "@/lib/request";

// Website form endpoint. Validates, then forwards to the POS backend
// (Express + MySQL) where staff see it live under "Website requests".
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (body.company) return Response.json({ ok: true, ref: "OK" }); // honeypot: silently drop bots

  const parsed = parseRequest(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 422 });

  const url = process.env.POS_API_URL;
  const key = process.env.WEBSITE_API_KEY;
  if (!url || !key) return Response.json({ error: "Online requests are offline right now.", fallback: true }, { status: 503 });

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/public/web-requests`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-website-key": key, "x-forwarded-for": req.headers.get("x-forwarded-for") ?? "" },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) return Response.json({ error: out.error ?? "Could not send your request.", fallback: res.status >= 500 }, { status: res.status });
    return Response.json({ ok: true, ref: out.ref });
  } catch {
    return Response.json({ error: "The hotel system did not respond.", fallback: true }, { status: 503 });
  }
}
