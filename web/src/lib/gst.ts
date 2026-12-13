// GST maths shared by the API, the admin editor (live totals) and the PDF.
// Om Communication Work is registered in Delhi, so a Delhi customer is an
// intra-state supply (CGST 9% + SGST 9%) and everyone else is IGST 18%.

export const SELLER_STATE = "Delhi";
export const GST_RATE = 18;

export type GstType = "CGST_SGST" | "IGST";

export interface LineItem {
  description: string;
  hsn?: string;
  quantity: number;
  unit_price: number;
  unit?: string;
}

export interface Totals {
  subtotal: number;
  gst_type: GstType;
  cgst: number;
  sgst: number;
  igst: number;
  gst_amount: number;
  total_amount: number;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function lineAmount(item: LineItem): number {
  return round2((Number(item.quantity) || 0) * (Number(item.unit_price) || 0));
}

export function gstTypeForState(customerState: string | null | undefined): GstType {
  const state = (customerState ?? SELLER_STATE).trim().toLowerCase();
  return state === "" || state === "delhi" || state === "nct of delhi" ? "CGST_SGST" : "IGST";
}

export function computeTotals(items: LineItem[], customerState?: string | null): Totals {
  const subtotal = round2(items.reduce((sum, item) => sum + lineAmount(item), 0));
  const gst_type = gstTypeForState(customerState);
  const half = round2((subtotal * GST_RATE) / 200);
  const cgst = gst_type === "CGST_SGST" ? half : 0;
  const sgst = gst_type === "CGST_SGST" ? half : 0;
  const igst = gst_type === "IGST" ? round2((subtotal * GST_RATE) / 100) : 0;
  const gst_amount = round2(cgst + sgst + igst);
  return { subtotal, gst_type, cgst, sgst, igst, gst_amount, total_amount: round2(subtotal + gst_amount) };
}

export function formatINR(n: number): string {
  return Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function belowHundred(n: number): string {
  if (n < 20) return ONES[n];
  return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ""}`;
}

function belowThousand(n: number): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const head = hundreds ? `${ONES[hundreds]} Hundred` : "";
  if (!rest) return head;
  return head ? `${head} ${belowHundred(rest)}` : belowHundred(rest);
}

// Indian numbering: crore / lakh / thousand.
export function amountInWords(amount: number): string {
  const rupees = Math.floor(amount);
  const paise = Math.round((amount - rupees) * 100);
  if (rupees === 0 && paise === 0) return "Zero Rupees Only";

  const parts: string[] = [];
  const units: [number, string][] = [[10_000_000, "Crore"], [100_000, "Lakh"], [1_000, "Thousand"]];
  let rest = rupees;
  for (const [size, name] of units) {
    const count = Math.floor(rest / size);
    if (count) parts.push(`${count >= 100 ? belowThousand(count) : belowHundred(count)} ${name}`);
    rest %= size;
  }
  if (rest) parts.push(belowThousand(rest));

  const rupeeText = parts.length ? `${parts.join(" ")} Rupees` : "";
  const paiseText = paise ? `${belowHundred(paise)} Paise` : "";
  return `${[rupeeText, paiseText].filter(Boolean).join(" and ")} Only`;
}
