import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, readJson, requireStaff, serverError } from "@/lib/http";
import { paymentStatus, withTotals } from "@/lib/records";
import { firstError, invoiceUpdate } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const { data, error } = await adminDb().from("invoices").select("*").eq("id", (await params).id).maybeSingle();
  if (error) return serverError(req, "invoices.get", error.message);
  if (!data) return json(req, { error: "Invoice not found." }, 404);
  return json(req, data);
}

// Admin: edit a bill or record a payment (amount_paid). Payment status follows.
export async function PUT(req: NextRequest, { params }: Ctx) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const parsed = invoiceUpdate.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  const id = (await params).id;
  const db = adminDb();
  const { data: existing, error: readError } = await db.from("invoices").select("*").eq("id", id).maybeSingle();
  if (readError) return serverError(req, "invoices.update", readError.message);
  if (!existing) return json(req, { error: "Invoice not found." }, 404);

  const merged = { ...existing, ...parsed.data };
  const changes = withTotals({ ...parsed.data, items: merged.items, customer_state: merged.customer_state });
  const amountPaid = Number(merged.amount_paid ?? 0);
  const { data, error } = await db
    .from("invoices")
    .update({ ...changes, payment_status: paymentStatus(amountPaid, changes.total_amount) })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return serverError(req, "invoices.update", error.message);
  return json(req, data);
}
