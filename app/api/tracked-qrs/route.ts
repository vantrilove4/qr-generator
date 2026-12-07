import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8192) {
    return NextResponse.json({ error: "invalid_request" }, { status: 413 });
  }

  let body: { targetUrl?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  if (typeof body.targetUrl !== "string" || body.targetUrl.trim().length === 0) {
    return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(body.targetUrl.trim());
  } catch {
    return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  }

  if (
    (target.protocol !== "http:" && target.protocol !== "https:") ||
    target.username.length > 0 ||
    target.password.length > 0 ||
    target.href.length > 2048
  ) {
    return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }

  try {
    const { data, error } = await supabase.rpc("create_tracked_qr", {
      p_target_url: target.href,
    });
    if (error || typeof data !== "string" || !/^[a-f0-9]{20}$/.test(data)) {
      return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
    }

    return NextResponse.json(
      { code: data, path: `/q/${data}` },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }
}
