import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { BUSINESS } from "@/lib/business";
import { amountInWords, formatINR, lineAmount, type LineItem } from "@/lib/gst";

export interface PdfDocumentData {
  kind: "QUOTATION" | "TAX INVOICE";
  number: string;
  date: string;
  secondaryDate?: { label: string; value: string } | null;
  customer: {
    name: string;
    company?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    gstin?: string | null;
  };
  items: LineItem[];
  subtotal: number;
  gst_type: "CGST_SGST" | "IGST";
  cgst: number;
  sgst: number;
  igst: number;
  total_amount: number;
  amount_paid?: number | null;
  terms?: string | null;
  notes?: string | null;
}

const A4 = { w: 595.28, h: 841.89 };
const M = 40;
const RED = rgb(196 / 255, 55 / 255, 82 / 255);
const INK = rgb(0.12, 0.13, 0.15);
const MUTED = rgb(0.42, 0.44, 0.48);
const LINE = rgb(0.86, 0.87, 0.89);
const ZEBRA = rgb(0.97, 0.97, 0.98);

// Columns: # | Description | HSN | Qty | Rate | Amount
const COLS = [
  { key: "no", w: 24, align: "left" },
  { key: "desc", w: 245, align: "left" },
  { key: "hsn", w: 50, align: "left" },
  { key: "qty", w: 40, align: "right" },
  { key: "rate", w: 76, align: "right" },
  { key: "amount", w: 80, align: "right" },
] as const;

interface Ctx {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  regular: PDFFont;
  bold: PDFFont;
}

// Standard PDF fonts only cover WinAnsi; swap anything else for a safe glyph.
function safe(font: PDFFont, input: string | null | undefined): string {
  const text = (input ?? "").replace(/₹/g, "Rs.").replace(/[\t\r]/g, " ");
  let out = "";
  for (const ch of text) {
    try {
      font.encodeText(ch);
      out += ch;
    } catch {
      out += "?";
    }
  }
  return out;
}

function wrap(font: PDFFont, text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of safe(font, text).split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = word;
      while (font.widthOfTextAtSize(line, size) > maxWidth && line.length > 1) {
        let cut = line.length - 1;
        while (cut > 1 && font.widthOfTextAtSize(line.slice(0, cut), size) > maxWidth) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    }
    lines.push(line);
  }
  return lines;
}

function text(ctx: Ctx, value: string, x: number, y: number, size = 9, font = ctx.regular, color = INK) {
  ctx.page.drawText(safe(font, value), { x, y, size, font, color });
}

function textRight(ctx: Ctx, value: string, right: number, y: number, size = 9, font = ctx.regular, color = INK) {
  const v = safe(font, value);
  ctx.page.drawText(v, { x: right - font.widthOfTextAtSize(v, size), y, size, font, color });
}

function newPage(ctx: Ctx) {
  ctx.page = ctx.doc.addPage([A4.w, A4.h]);
  ctx.y = A4.h - M;
}

function ensureSpace(ctx: Ctx, needed: number, onBreak?: () => void) {
  if (ctx.y - needed >= M + 30) return;
  newPage(ctx);
  onBreak?.();
}

function drawLetterhead(ctx: Ctx, data: PdfDocumentData) {
  ctx.page.drawRectangle({ x: 0, y: A4.h - 6, width: A4.w, height: 6, color: RED });
  let y = A4.h - M - 4;
  text(ctx, BUSINESS.name, M, y, 18, ctx.bold, RED);
  y -= 14;
  text(ctx, BUSINESS.tagline, M, y, 8.5, ctx.regular, MUTED);
  for (const line of BUSINESS.addressLines) {
    y -= 12;
    text(ctx, line, M, y, 8.5);
  }
  y -= 12;
  text(ctx, `Phone: ${BUSINESS.phone}   Email: ${BUSINESS.email}`, M, y, 8.5);
  y -= 12;
  text(ctx, `GSTIN: ${BUSINESS.gstin}   State: ${BUSINESS.state}`, M, y, 8.5, ctx.bold);

  const right = A4.w - M;
  textRight(ctx, data.kind, right, A4.h - M - 4, 16, ctx.bold);
  textRight(ctx, `No: ${data.number}`, right, A4.h - M - 22, 9.5, ctx.bold);
  textRight(ctx, `Date: ${data.date}`, right, A4.h - M - 35, 9);
  if (data.secondaryDate) {
    textRight(ctx, `${data.secondaryDate.label}: ${data.secondaryDate.value}`, right, A4.h - M - 48, 9);
  }
  ctx.y = y - 16;
  ctx.page.drawLine({ start: { x: M, y: ctx.y }, end: { x: right, y: ctx.y }, thickness: 1, color: LINE });
  ctx.y -= 18;
}

function drawCustomer(ctx: Ctx, data: PdfDocumentData) {
  const c = data.customer;
  text(ctx, data.kind === "QUOTATION" ? "QUOTATION FOR" : "BILL TO", M, ctx.y, 8, ctx.bold, MUTED);
  ctx.y -= 14;
  text(ctx, c.name, M, ctx.y, 11, ctx.bold);
  const lines = [
    c.company,
    [c.address, c.city].filter(Boolean).join(", "),
    c.state ? `State: ${c.state}` : null,
    [c.phone && `Phone: ${c.phone}`, c.email && `Email: ${c.email}`].filter(Boolean).join("   "),
    c.gstin ? `GSTIN: ${c.gstin}` : null,
  ].filter((l): l is string => Boolean(l));
  for (const line of lines) {
    for (const wrapped of wrap(ctx.regular, line, 9, 330)) {
      ctx.y -= 12;
      text(ctx, wrapped, M, ctx.y, 9);
    }
  }
  ctx.y -= 20;
}

function drawTableHeader(ctx: Ctx) {
  const labels = ["#", "Description", "HSN/SAC", "Qty", "Rate (Rs.)", "Amount (Rs.)"];
  ctx.page.drawRectangle({ x: M, y: ctx.y - 6, width: A4.w - 2 * M, height: 20, color: RED });
  let x = M;
  COLS.forEach((col, i) => {
    if (col.align === "right") textRight(ctx, labels[i], x + col.w - 6, ctx.y, 8.5, ctx.bold, rgb(1, 1, 1));
    else text(ctx, labels[i], x + 6, ctx.y, 8.5, ctx.bold, rgb(1, 1, 1));
    x += col.w;
  });
  ctx.y -= 22;
}

function drawItems(ctx: Ctx, items: LineItem[]) {
  drawTableHeader(ctx);
  items.forEach((item, index) => {
    const descLines = wrap(ctx.regular, item.description, 9, COLS[1].w - 12);
    const rowHeight = Math.max(1, descLines.length) * 12 + 8;
    ensureSpace(ctx, rowHeight, () => drawTableHeader(ctx));

    if (index % 2 === 1) {
      ctx.page.drawRectangle({ x: M, y: ctx.y - rowHeight + 12, width: A4.w - 2 * M, height: rowHeight, color: ZEBRA });
    }
    const unit = item.unit ? ` ${item.unit}` : "";
    const cells = [String(index + 1), "", item.hsn ?? "", `${item.quantity}${unit}`, formatINR(item.unit_price), formatINR(lineAmount(item))];
    let x = M;
    COLS.forEach((col, i) => {
      if (i === 1) descLines.forEach((l, li) => text(ctx, l, x + 6, ctx.y - li * 12, 9));
      else if (col.align === "right") textRight(ctx, cells[i], x + col.w - 6, ctx.y, 9);
      else text(ctx, cells[i], x + 6, ctx.y, 9);
      x += col.w;
    });
    ctx.y -= rowHeight;
  });
  ctx.page.drawLine({ start: { x: M, y: ctx.y + 8 }, end: { x: A4.w - M, y: ctx.y + 8 }, thickness: 1, color: LINE });
}

function drawTotals(ctx: Ctx, data: PdfDocumentData) {
  const rows: [string, number, boolean][] = [["Subtotal (taxable value)", data.subtotal, false]];
  if (data.gst_type === "CGST_SGST") {
    rows.push(["CGST @ 9%", data.cgst, false], ["SGST @ 9%", data.sgst, false]);
  } else {
    rows.push(["IGST @ 18%", data.igst, false]);
  }
  rows.push(["Total", data.total_amount, true]);
  if (data.kind === "TAX INVOICE" && data.amount_paid) {
    rows.push(["Amount received", data.amount_paid, false]);
    rows.push(["Balance due", Math.max(0, data.total_amount - data.amount_paid), true]);
  }

  ensureSpace(ctx, rows.length * 16 + 50);
  ctx.y -= 8;
  const right = A4.w - M;
  const labelX = right - 230;
  for (const [label, value, strong] of rows) {
    if (strong) ctx.page.drawRectangle({ x: labelX - 8, y: ctx.y - 5, width: 238, height: 18, color: ZEBRA });
    text(ctx, label, labelX, ctx.y, strong ? 10 : 9, strong ? ctx.bold : ctx.regular);
    textRight(ctx, `Rs. ${formatINR(value)}`, right - 6, ctx.y, strong ? 10 : 9, strong ? ctx.bold : ctx.regular);
    ctx.y -= 18;
  }
  ctx.y -= 4;
  for (const line of wrap(ctx.regular, `Amount in words: ${amountInWords(data.total_amount)}`, 9, A4.w - 2 * M)) {
    text(ctx, line, M, ctx.y, 9, ctx.bold);
    ctx.y -= 12;
  }
  ctx.y -= 10;
}

function drawBlock(ctx: Ctx, title: string, body: string | null | undefined) {
  if (!body?.trim()) return;
  const lines = body
    .split("\n")
    .filter((l) => l.trim())
    .flatMap((l, i) => wrap(ctx.regular, `${i + 1}. ${l.trim()}`, 8.5, A4.w - 2 * M));
  ensureSpace(ctx, 30);
  text(ctx, title, M, ctx.y, 9, ctx.bold, RED);
  ctx.y -= 13;
  for (const line of lines) {
    ensureSpace(ctx, 12);
    text(ctx, line, M, ctx.y, 8.5, ctx.regular, MUTED);
    ctx.y -= 11;
  }
  ctx.y -= 10;
}

function drawSignatureAndFooters(ctx: Ctx) {
  ensureSpace(ctx, 60);
  const right = A4.w - M;
  textRight(ctx, `For ${BUSINESS.name}`, right, ctx.y - 6, 9, ctx.bold);
  textRight(ctx, "Authorised Signatory", right, ctx.y - 46, 8.5, ctx.regular, MUTED);

  const pages = ctx.doc.getPages();
  pages.forEach((page, i) => {
    const footer = `This is a computer-generated document.   Page ${i + 1} of ${pages.length}`;
    const size = 7.5;
    page.drawText(safe(ctx.regular, footer), {
      x: (A4.w - ctx.regular.widthOfTextAtSize(footer, size)) / 2,
      y: 22,
      size,
      font: ctx.regular,
      color: MUTED,
    });
  });
}

export async function renderDocumentPdf(data: PdfDocumentData): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${data.kind} ${data.number}`);
  doc.setAuthor(BUSINESS.name);
  doc.setCreator(BUSINESS.name);

  const ctx: Ctx = {
    doc,
    page: doc.addPage([A4.w, A4.h]),
    y: A4.h - M,
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
  };

  drawLetterhead(ctx, data);
  drawCustomer(ctx, data);
  drawItems(ctx, data.items);
  drawTotals(ctx, data);
  drawBlock(ctx, "Notes", data.notes);
  drawBlock(ctx, "Terms & Conditions", data.terms);
  drawSignatureAndFooters(ctx);

  return doc.save();
}
