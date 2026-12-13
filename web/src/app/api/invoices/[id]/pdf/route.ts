import type { NextRequest } from "next/server";
import { adminDb } from "@/lib/supabase/admin";
import { json, requireStaff, serverError } from "@/lib/http";
import { renderDocumentPdf } from "@/lib/pdf";
import { formatDate, pdfResponse } from "@/lib/pdf-response";
import { DEFAULT_TERMS } from "@/lib/records";

// Admin: /api/invoices/{id}/pdf (inline view) or ?download=1
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { denied } = await requireStaff(req);
  if (denied) return denied;

  const { data: inv, error } = await adminDb().from("invoices").select("*").eq("id", (await params).id).maybeSingle();
  if (error) return serverError(req, "invoices.pdf", error.message);
  if (!inv) return json(req, { error: "Invoice not found." }, 404);

  const bytes = await renderDocumentPdf({
    kind: "TAX INVOICE",
    number: inv.invoice_number,
    date: formatDate(inv.invoice_date),
    secondaryDate: inv.due_date ? { label: "Due date", value: formatDate(inv.due_date) } : null,
    customer: {
      name: inv.customer_name, phone: inv.phone, email: inv.email,
      address: inv.address, city: inv.city, state: inv.customer_state, gstin: inv.customer_gstin,
    },
    items: inv.items ?? [],
    subtotal: Number(inv.subtotal), gst_type: inv.gst_type,
    cgst: Number(inv.cgst), sgst: Number(inv.sgst), igst: Number(inv.igst),
    total_amount: Number(inv.total_amount),
    amount_paid: Number(inv.amount_paid),
    terms: inv.terms || DEFAULT_TERMS, notes: inv.notes,
  });
  return pdfResponse(bytes, `${inv.invoice_number}.pdf`, req.nextUrl.searchParams.has("download"));
}
