import { getIndexNowKey } from "@/lib/env";

// IndexNow ownership proof: the file must contain exactly the key.
export function GET() {
  try {
    const key = getIndexNowKey();
    if (!key) return new Response("Not configured", { status: 404 });
    return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
  } catch (err) {
    console.error(`[indexnow.txt GET] ${err.message}`);
    return new Response("Server error", { status: 500 });
  }
}
