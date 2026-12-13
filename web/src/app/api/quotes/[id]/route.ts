import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, readJson, requireStaff, serverError } from "@/lib/http";
import { DEFAULT_TERMS, QUOTE_STAGES, nextNumber, withTotals } from "@/lib/records";
import { firstError, quoteUpdate } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const { data, error } = await adminDb().from("leads_quotes").select("*").eq("id", (await params).id).maybeSingle();
  if (error) return serverError(req, "quotes.get", error.message);
  if (!data) return json(req, { error: "Quote not found." }, 404);
  return json(req, data);
}

// Admin: edit a lead/quote. Totals are recomputed; moving a lead into a quote
// stage (Draft/Sent/Approved) gives it a QT number if it has none.
export async function PUT(req: NextRequest, { params }: Ctx) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const parsed = quoteUpdate.safeParse(await readJson(req));
  if (!parsed.success) return json(req, { error: firstError(parsed.error) }, 400);

  const id = (await params).id;
  const db = adminDb();
  const { data: existing, error: readError } = await db.from("leads_quotes").select("*").eq("id", id).maybeSingle();
  if (readError) return serverError(req, "quotes.update", readError.message);
  if (!existing) return json(req, { error: "Quote not found." }, 404);

  try {
    const merged = { ...existing, ...parsed.data };
    const becomesQuote = !existing.quote_number && QUOTE_STAGES.includes(merged.status);
    const changes = withTotals({
      ...parsed.data,
      items: merged.items,
      customer_state: merged.customer_state,
      ...(becomesQuote ? { quote_number: await nextNumber("QT"), terms: merged.terms ?? DEFAULT_TERMS } : {}),
    });
    const { data, error } = await db.from("leads_quotes").update(changes).eq("id", id).select("*").single();
    if (error) return serverError(req, "quotes.update", error.message);
    return json(req, data);
  } catch (e) {
    return serverError(req, "quotes.update", (e as Error).message);
  }
}
