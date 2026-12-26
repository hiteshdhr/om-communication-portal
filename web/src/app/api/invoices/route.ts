import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, readJson, requireStaff, serverError } from "@/lib/http";
import { listParams, searchFilter } from "@/lib/list";
import { DEFAULT_TERMS, nextNumber, paymentStatus, withTotals } from "@/lib/records";
import { firstError, invoiceInput } from "@/lib/validation";

// Admin: list bills. ?payment_status=, ?q= search, ?limit=&offset=, or ?summary=1
// for the total still owed across every bill.
export async function GET(req: NextRequest) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;
  if (req.nextUrl.searchParams.has("summary")) return outstandingSummary(req);

  const { from, to, q } = listParams(req);
  let query = adminDb()
    .from("invoices")
    .select("id, invoice_number, quote_id, customer_name, city, total_amount, amount_paid, payment_status, invoice_date, created_at")
    .order("created_at", { ascending: false })
    .range(from, to);
  const status = req.nextUrl.searchParams.get("payment_status");
  if (status) query = query.eq("payment_status", status);
  if (q) query = query.or(searchFilter(q, ["invoice_number", "customer_name", "city"]));

  const { data, error } = await query;
  if (error) return serverError(req, "invoices.list", error.message);
  return json(req, data);
}

async function outstandingSummary(req: NextRequest) {
  const { data, error } = await adminDb()
    .from("invoices")
    .select("total_amount, amount_paid")
    .in("payment_status", ["Unpaid", "Partial"]);
  if (error) return serverError(req, "invoices.summary", error.message);
  const outstanding = data.reduce((sum, r) => sum + Math.max(0, Number(r.total_amount) - Number(r.amount_paid)), 0);
  return json(req, { outstanding });
}

// Admin: create a GST bill. With quote_id and no items, copies the quote.
export async function POST(req: NextRequest) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const raw = (await readJson(req)) as Record<string, unknown> | null;
  const db = adminDb();
  let body: Record<string, unknown> = raw ?? {};

  if (typeof body.quote_id === "string" && !(Array.isArray(body.items) && body.items.length)) {
    const { data: quote } = await db.from("leads_quotes").select("*").eq("id", body.quote_id).maybeSingle();
    if (!quote) return json(req, { error: "Quote not found." }, 404);
    const { customer_name, phone, email, address, city, customer_state, customer_gstin, items, terms } = quote;
    body = { customer_name, phone, email, address, city, customer_state, customer_gstin, terms, ...body, items };
  }

  const parsed = invoiceInput.safeParse(body);
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  try {
    const row = withTotals({
      ...parsed.data,
      invoice_number: await nextNumber("INV"),
      terms: parsed.data.terms ?? DEFAULT_TERMS,
      invoice_date: parsed.data.invoice_date ?? undefined,
    });
    const { data, error } = await db
      .from("invoices")
      .insert({ ...row, payment_status: paymentStatus(row.amount_paid, row.total_amount) })
      .select("*")
      .single();
    if (error) return serverError(req, "invoices.create", error.message);
    return json(req, data, 201);
  } catch (e) {
    return serverError(req, "invoices.create", (e as Error).message);
  }
}
