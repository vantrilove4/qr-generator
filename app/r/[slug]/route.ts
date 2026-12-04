import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!/^[a-f0-9]{12}$/.test(slug)) {
    const response = NextResponse.redirect(new URL("/shorten?notFound=1", request.url));
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return new NextResponse("Short links are temporarily unavailable.", { status: 503 });
  }

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  let data: unknown;
  let error: unknown;
  try {
    const result = await supabase.rpc("resolve_short_link", { p_slug: slug });
    data = result.data;
    error = result.error;
  } catch {
    return new NextResponse("Short links are temporarily unavailable.", { status: 503 });
  }

  if (error) {
    return new NextResponse("Short links are temporarily unavailable.", { status: 503 });
  }
  if (typeof data !== "string") {
    const response = NextResponse.redirect(new URL("/shorten?notFound=1", request.url));
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  let target: URL;
  try {
    target = new URL(data);
  } catch {
    return new NextResponse("This short link has an invalid destination.", { status: 410 });
  }
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    return new NextResponse("This short link has an invalid destination.", { status: 410 });
  }

  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
