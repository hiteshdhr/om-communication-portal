import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, preflight, rateLimit, readJson, requireStaff, serverError } from "@/lib/http";
import { legacyTicketValue, maskName } from "@/lib/records";
import { firstError, ticketUpdate } from "@/lib/validation";

export const OPTIONS = preflight;

type Ctx = { params: Promise<{ ticketId: string }> };

// Public: track a ticket by its number (OCW-1001). Name is masked.
export async function GET(req: NextRequest, { params }: Ctx) {
  const limited = await rateLimit(req, "track", 20, 60);
  if (limited) return limited;

  const ticketId = (await params).ticketId.trim().toUpperCase();
  const { data, error } = await adminDb()
    .from("tickets")
    .select("ticket_id, customer_name, service_category, priority, status, assigned_technician, created_at, updated_at")
    .eq("ticket_id", ticketId)
    .maybeSingle();
  if (error) return serverError(req, "tickets.track", error.message);
  if (!data) return json(req, { error: "Ticket not found." }, 404);

  return json(req, {
    ticket_id: data.ticket_id,
    ticketNumber: data.ticket_id,
    clientName: maskName(data.customer_name),
    issueCategory: data.service_category ?? "",
    priority: legacyTicketValue(data.priority),
    status: legacyTicketValue(data.status),
    assignedTechnician: data.assigned_technician ?? "Awaiting Assignment",
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  });
}

// Admin: change status, priority or technician.
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const parsed = ticketUpdate.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  const ticketId = (await params).ticketId.trim().toUpperCase();
  const db = adminDb();
  const changes: Record<string, unknown> = { ...parsed.data };

  // Giving an Open ticket a technician moves it to Assigned automatically.
  if (parsed.data.assigned_technician && !parsed.data.status) {
    const { data: current } = await db.from("tickets").select("status").eq("ticket_id", ticketId).maybeSingle();
    if (current?.status === "Open") changes.status = "Assigned";
  }
  if (changes.status === "Resolved") changes.resolved_at = new Date().toISOString();
  else if (changes.status) changes.resolved_at = null;

  const { data, error } = await db
    .from("tickets")
    .update(changes)
    .eq("ticket_id", ticketId)
    .select("*")
    .maybeSingle();
  if (error) return serverError(req, "tickets.update", error.message);
  if (!data) return json(req, { error: "Ticket not found." }, 404);
  return json(req, data);
}
