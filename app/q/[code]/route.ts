import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code: rawCode } = await params;
  const code = rawCode.toLowerCase();
  if (!/^[a-f0-9]{20}$/.test(code)) {
    return new NextResponse("QR code not found.", { status: 404 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return new NextResponse("QR tracking is temporarily unavailable.", { status: 503 });
  }

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  try {
    const { data, error } = await supabase.rpc("record_tracked_qr_access", {
      p_code: code,
    });
    if (error) {
      return new NextResponse("QR tracking is temporarily unavailable.", { status: 503 });
    }
    if (typeof data !== "string") {
      return new NextResponse("QR code not found.", { status: 404 });
    }

    let target: URL;
    try {
      target = new URL(data);
    } catch {
      return new NextResponse("This QR code has an invalid destination.", { status: 410 });
    }
    if (target.protocol !== "http:" && target.protocol !== "https:") {
      return new NextResponse("This QR code has an invalid destination.", { status: 410 });
    }

    const response = NextResponse.redirect(target, 302);
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  } catch {
    return new NextResponse("QR tracking is temporarily unavailable.", { status: 503 });
  }
}
