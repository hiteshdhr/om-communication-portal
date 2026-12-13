import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { env } from "@/lib/env";
import { adminDb } from "@/lib/supabase/admin";
import { getStaffUser } from "@/lib/auth";

// ─── CORS: the public website lives on a different origin from this API ─────
function corsHeaders(req: NextRequest): Record<string, string> {
  const origin = req.headers.get("origin");
  if (!origin || !env.allowedOrigins().includes(origin.replace(/\/+$/, ""))) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, X-Requested-With",
    "Access-Control-Max-Age": "3600",
    Vary: "Origin",
  };
}

export function json(req: NextRequest, body: unknown, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...corsHeaders(req), ...extra } });
}

export function preflight(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

// ─── Client IP: Cloudflare sets cf-connecting-ip and clients cannot forge it ──
export function clientIp(req: NextRequest): string {
  return (
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

// Returns a 429 response when over the limit, otherwise null.
// Fails open on database errors so a hiccup never loses a customer's lead.
export async function rateLimit(req: NextRequest, bucket: string, limit: number, windowSeconds: number) {
  const { data, error } = await adminDb().rpc("check_rate_limit", {
    p_key: `${bucket}:${clientIp(req)}`,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error(`[rate-limit] check failed for ${bucket}: ${error.message}`);
    return null;
  }
  if (data === false) {
    return json(req, { error: "Too many requests. Please wait a minute and try again." }, 429, {
      "Retry-After": String(windowSeconds),
    });
  }
  return null;
}

export async function readJson(req: NextRequest): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}

// Admin endpoints: same-origin cookie session + staff allow-list.
export async function requireStaff(req: NextRequest) {
  const user = await getStaffUser();
  if (!user) return { user: null, denied: json(req, { error: "Authentication required." }, 401) };
  return { user, denied: null };
}

export function serverError(req: NextRequest, where: string, message: string) {
  console.error(`[${where}] ${message}`);
  return json(req, { error: "Something went wrong. Please try again or call +91 72177 15296." }, 500);
}
