import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code: rawCode } = await params;
  const code = rawCode.toLowerCase();
  if (!/^[a-f0-9]{20}$/.test(code)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  try {
    const { data, error } = await supabase.rpc("get_tracked_qr_stats", {
      p_code: code,
    });
    if (error) {
      return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
    }

    const row = Array.isArray(data) ? data[0] : null;
    if (!row || typeof row !== "object") {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }

    const stats = row as {
      access_count: number | string;
      created_at: string;
      last_accessed_at: string | null;
    };

    return NextResponse.json(
      {
        code,
        accessCount: Number(stats.access_count),
        createdAt: stats.created_at,
        lastAccessedAt: stats.last_accessed_at,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }
}
