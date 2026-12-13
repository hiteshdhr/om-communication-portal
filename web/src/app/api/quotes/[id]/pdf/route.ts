import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, requireStaff, serverError } from "@/lib/http";
import { renderDocumentPdf } from "@/lib/pdf";
import { formatDate, pdfResponse } from "@/lib/pdf-response";
import { DEFAULT_TERMS } from "@/lib/records";

// Admin: /api/quotes/{id}/pdf (inline view) or ?download=1
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const { data: q, error } = await adminDb().from("leads_quotes").select("*").eq("id", (await params).id).maybeSingle();
  if (error) return serverError(req, "quotes.pdf", error.message);
  if (!q) return json(req, { error: "Quote not found." }, 404);
  if (!q.quote_number) return json(req, { error: "Add items and save this as a quote first." }, 409);

  const bytes = await renderDocumentPdf({
    kind: "QUOTATION",
    number: q.quote_number,
    date: formatDate(q.updated_at ?? q.created_at),
    secondaryDate: q.valid_until ? { label: "Valid until", value: formatDate(q.valid_until) } : null,
    customer: {
      name: q.customer_name, company: q.company_name, phone: q.phone, email: q.email,
      address: q.address, city: q.city, state: q.customer_state, gstin: q.customer_gstin,
    },
    items: q.items ?? [],
    subtotal: Number(q.subtotal), gst_type: q.gst_type,
    cgst: Number(q.cgst), sgst: Number(q.sgst), igst: Number(q.igst),
    total_amount: Number(q.total_amount),
    terms: q.terms || DEFAULT_TERMS, notes: q.notes,
  });
  return pdfResponse(bytes, `${q.quote_number}.pdf`, req.nextUrl.searchParams.has("download"));
}
