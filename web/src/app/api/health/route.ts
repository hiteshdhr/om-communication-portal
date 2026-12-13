import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json } from "@/lib/http";

export const dynamic = "force-dynamic";

// Uptime monitors point here: it proves the API AND the database both answer.
export async function GET(req: NextRequest) {
  const started = Date.now();
  const { error } = await adminDb().from("tickets").select("id", { head: true, count: "exact" }).limit(1);
  if (error) {
    console.error(`[health] database check failed: ${error.message}`);
    return json(req, { status: "DOWN", database: "DOWN" }, 503);
  }
  return json(req, { status: "UP", database: "UP", dbLatencyMs: Date.now() - started });
}
