import type { NextRequest } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/supabase/admin";
import { json, readJson, requireStaff, serverError } from "@/lib/http";
import { listParams, searchFilter } from "@/lib/list";
import { DEFAULT_TERMS, nextNumber, withTotals } from "@/lib/records";
import { firstError, quoteInput } from "@/lib/validation";

// Admin: list leads and quotes. ?status=New, ?kind=quotes|leads, ?q= search, ?limit=&offset=
export async function GET(req: NextRequest) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const params = req.nextUrl.searchParams;
  const { from, to, q } = listParams(req);
  let query = adminDb()
    .from("leads_quotes")
    .select("id, quote_number, customer_name, company_name, phone, city, space_type, service_type, status, total_amount, source, created_at, updated_at")
    .order("created_at", { ascending: false })
    .range(from, to);
  const status = params.get("status");
  if (status) query = query.eq("status", status);
  if (params.get("kind") === "quotes") query = query.not("quote_number", "is", null);
  if (params.get("kind") === "leads") query = query.is("quote_number", null);
  if (q) query = query.or(searchFilter(q, ["quote_number", "customer_name", "company_name", "phone", "city"]));

  const { data, error } = await query;
  if (error) return serverError(req, "quotes.list", error.message);
  return json(req, data);
}

const createBody = quoteInput.extend({ lead_id: z.uuid().optional() });

// Admin: create a quote, either fresh or by pricing an existing lead (lead_id).
export async function POST(req: NextRequest) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const parsed = createBody.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  const { lead_id, ...fields } = parsed.data;
  const db = adminDb();
  try {
    if (lead_id) {
      const { data: lead } = await db.from("leads_quotes").select("quote_number").eq("id", lead_id).maybeSingle();
      if (!lead) return json(req, { error: "Lead not found." }, 404);
      const quote_number = lead.quote_number ?? (await nextNumber("QT"));
      const row = withTotals({ ...fields, quote_number, terms: fields.terms ?? DEFAULT_TERMS });
      const { data, error } = await db.from("leads_quotes").update(row).eq("id", lead_id).select("*").single();
      if (error) return serverError(req, "quotes.fromLead", error.message);
      return json(req, data, 200);
    }

    const row = withTotals({
      ...fields,
      quote_number: await nextNumber("QT"),
      terms: fields.terms ?? DEFAULT_TERMS,
      source: "admin",
    });
    const { data, error } = await db.from("leads_quotes").insert(row).select("*").single();
    if (error) return serverError(req, "quotes.create", error.message);
    return json(req, data, 201);
  } catch (e) {
    return serverError(req, "quotes.create", (e as Error).message);
  }
}
