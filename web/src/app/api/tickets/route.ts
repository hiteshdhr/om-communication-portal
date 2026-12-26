import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, preflight, rateLimit, readJson, requireStaff, serverError } from "@/lib/http";
import { listParams, searchFilter } from "@/lib/list";
import { legacyTicketValue, nextNumber } from "@/lib/records";
import { firstError, ticketInput } from "@/lib/validation";

export const OPTIONS = preflight;

// Public: raise a support / AMC complaint.
export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, "ticket", 5, 60);
  if (limited) return limited;

  const parsed = ticketInput.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  try {
    const ticketId = await nextNumber("TICKET");
    const { error } = await adminDb()
      .from("tickets")
      .insert({ ...parsed.data, ticket_id: ticketId, status: "Open" });
    if (error) return serverError(req, "tickets.create", error.message);

    return json(req, {
      message: "Ticket submitted successfully.",
      ticket_id: ticketId,
      ticketNumber: ticketId,
      status: legacyTicketValue("Open"),
    });
  } catch (e) {
    return serverError(req, "tickets.create", (e as Error).message);
  }
}

// Admin: list tickets. ?status=Open or Active (not Resolved), ?q= search, ?limit=&offset=
export async function GET(req: NextRequest) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const { from, to, q } = listParams(req);
  let query = adminDb().from("tickets").select("*").order("created_at", { ascending: false }).range(from, to);
  const status = req.nextUrl.searchParams.get("status");
  if (status === "Active") query = query.neq("status", "Resolved");
  else if (status) query = query.eq("status", status);
  if (q) query = query.or(searchFilter(q, ["ticket_id", "customer_name", "phone", "address"]));

  const { data, error } = await query;
  if (error) return serverError(req, "tickets.list", error.message);
  return json(req, data);
}
