import { test } from "node:test";
import assert from "node:assert/strict";
import { amountInWords, computeTotals, gstTypeForState } from "../src/lib/gst";

const items = [
  { description: "4MP IP dome camera", quantity: 4, unit_price: 2850 },
  { description: "8-channel NVR", quantity: 1, unit_price: 6499.5 },
];

test("Delhi customer: CGST 9% + SGST 9%", () => {
  const t = computeTotals(items, "Delhi");
  assert.equal(t.subtotal, 17899.5);
  assert.equal(t.gst_type, "CGST_SGST");
  assert.equal(t.cgst, 1610.96);
  assert.equal(t.sgst, 1610.96);
  assert.equal(t.igst, 0);
  assert.equal(t.total_amount, 21121.42);
});

test("Out-of-state customer (Haryana): IGST 18%", () => {
  const t = computeTotals(items, "Haryana");
  assert.equal(t.gst_type, "IGST");
  assert.equal(t.igst, 3221.91);
  assert.equal(t.cgst + t.sgst, 0);
  assert.equal(t.total_amount, 21121.41);
});

test("state matching is case-insensitive and blank means Delhi", () => {
  assert.equal(gstTypeForState("delhi"), "CGST_SGST");
  assert.equal(gstTypeForState("NCT of Delhi"), "CGST_SGST");
  assert.equal(gstTypeForState(""), "CGST_SGST");
  assert.equal(gstTypeForState("Uttar Pradesh"), "IGST");
});

test("empty quote totals to zero", () => {
  assert.equal(computeTotals([], "Delhi").total_amount, 0);
});

test("amount in words uses Indian numbering", () => {
  assert.equal(amountInWords(21121.42), "Twenty One Thousand One Hundred Twenty One Rupees and Forty Two Paise Only");
  assert.equal(amountInWords(1250000), "Twelve Lakh Fifty Thousand Rupees Only");
  assert.equal(amountInWords(30000000), "Three Crore Rupees Only");
  assert.equal(amountInWords(0), "Zero Rupees Only");
});
