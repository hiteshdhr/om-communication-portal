import "server-only";
import { computeTotals, type LineItem } from "@/lib/gst";
import { adminDb } from "@/lib/supabase/admin";

export const QUOTE_STAGES = ["Draft", "Sent", "Approved"];

export const DEFAULT_TERMS = [
  "Prices are valid for 15 days from the date of this document.",
  "50% advance with order confirmation, balance on completion of installation.",
  "Warranty as per manufacturer terms; installation workmanship covered for 6 months.",
  "Civil work, permissions and electrical points are in the customer's scope unless listed above.",
].join("\n");

export async function nextNumber(kind: "QT" | "INV" | "TICKET"): Promise<string> {
  const { data, error } = await adminDb().rpc("next_document_number", { p_kind: kind });
  if (error || typeof data !== "string") throw new Error(`numbering failed: ${error?.message ?? "no value"}`);
  return data;
}

// Totals are always recomputed server-side; client-sent totals are ignored.
export function withTotals<T extends { items?: LineItem[]; customer_state?: string | null }>(row: T) {
  return { ...row, ...computeTotals(row.items ?? [], row.customer_state) };
}

export function paymentStatus(amountPaid: number, total: number): "Unpaid" | "Partial" | "Paid" {
  if (amountPaid <= 0) return "Unpaid";
  return amountPaid + 0.005 >= total ? "Paid" : "Partial";
}

// The public website's tracking page understands the old Java status codes.
const LEGACY_LEAD_STATUS: Record<string, string> = {
  New: "NEW",
  Contacted: "CONTACTED",
  Draft: "QUOTATION_PREPARING",
  Sent: "QUOTED",
  Approved: "WON",
  Lost: "LOST",
};
export const legacyLeadStatus = (s: string) => LEGACY_LEAD_STATUS[s] ?? "NEW";
export const legacyTicketValue = (s: string) => s.toUpperCase().replace(/\s+/g, "_");

// Ticket IDs are sequential, so the public tracker never shows a full name.
export function maskName(name: string): string {
  const [first, ...rest] = name.trim().split(/\s+/);
  const initial = rest.length ? ` ${rest[rest.length - 1][0]}.` : "";
  return `${first}${initial}`;
}
