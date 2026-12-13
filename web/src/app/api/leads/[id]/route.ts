import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, preflight, rateLimit, serverError } from "@/lib/http";
import { legacyLeadStatus } from "@/lib/records";

export const OPTIONS = preflight;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Public: "track my request" on the complaint desk. Returns no personal details.
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const limited = await rateLimit(req, "track", 20, 60);
  if (limited) return limited;

  const { id } = await params;
  if (!UUID.test(id)) return json(req, { error: "Inquiry not found." }, 404);

  const { data, error } = await adminDb()
    .from("leads_quotes")
    .select("id, status, services, space_type, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) return serverError(req, "leads.track", error.message);
  if (!data) return json(req, { error: "Inquiry not found." }, 404);

  return json(req, {
    inquiryId: data.id,
    status: legacyLeadStatus(data.status),
    servicesRequired: data.services ?? [],
    facilityType: data.space_type ?? "",
    createdAt: data.created_at,
  });
}
