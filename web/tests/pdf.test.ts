import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { PDFDocument } from "pdf-lib";
import { computeTotals } from "../src/lib/gst";
import { renderDocumentPdf } from "../src/lib/pdf";

const many = Array.from({ length: 45 }, (_, i) => ({
  description: i === 3
    ? "Cat6 cabling with conduit, laid through the riser shaft for floors 1–12 — includes ₹ surcharge note and Hindi नाम"
    : `Item ${i + 1}: 2MP bullet camera with 30m IR night vision`,
  hsn: "8525", quantity: 1 + (i % 3), unit_price: 1499,
}));

test("renders a multi-page GST invoice without crashing on ₹ or Hindi text", async () => {
  const totals = computeTotals(many, "Delhi");
  const bytes = await renderDocumentPdf({
    kind: "TAX INVOICE", number: "INV-2026-001", date: "13 Dec 2026",
    secondaryDate: { label: "Due date", value: "28 Dec 2026" },
    customer: { name: "Rahul Sharma", company: "Green Valley RWA", phone: "9876543210",
      address: "Sector 62", city: "Noida", state: "Delhi", gstin: "07AAAAA0000A1Z5" },
    items: many, ...totals, amount_paid: 10000,
    terms: "50% advance\nWarranty as per manufacturer", notes: "Installation within 3 working days.",
  });
  const doc = await PDFDocument.load(bytes);
  assert.ok(doc.getPageCount() >= 2, "45 items should span pages");
  if (process.env.PDF_OUT) writeFileSync(process.env.PDF_OUT, bytes);
});
