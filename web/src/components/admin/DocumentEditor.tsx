"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { computeTotals, lineAmount, type LineItem } from "@/lib/gst";
import { api, inr } from "./api";
import { StatusBadge } from "./StatusBadge";

type Kind = "quote" | "invoice";
type Doc = Record<string, unknown> & { id?: string; items: LineItem[] };

const STATES = [
  "Delhi", "Uttar Pradesh", "Haryana", "Rajasthan", "Punjab", "Uttarakhand", "Himachal Pradesh",
  "Madhya Pradesh", "Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Telangana", "West Bengal", "Bihar",
];
const QUOTE_STATUSES = ["New", "Contacted", "Draft", "Sent", "Approved", "Lost"];
const blankItem = (): LineItem => ({ description: "", hsn: "", unit: "", quantity: 1, unit_price: 0 });
const str = (v: unknown) => (v == null ? "" : String(v));

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label>{label}</label>
      {children}
    </div>
  );
}

function ItemsTable({ items, onChange }: { items: LineItem[]; onChange: (items: LineItem[]) => void }) {
  const update = (i: number, patch: Partial<LineItem>) =>
    onChange(items.map((item, idx) => (idx === i ? { ...item, ...patch } : item)));

  return (
    <div className="table-wrap">
      <table className="items">
        <thead>
          <tr>
            <th style={{ width: "40%" }}>Description</th>
            <th>HSN/SAC</th>
            <th>Unit</th>
            <th className="num">Qty</th>
            <th className="num">Rate (Rs.)</th>
            <th className="num">Amount</th>
            <th aria-label="Remove" />
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td><input value={item.description} placeholder="e.g. 4MP IP dome camera" onChange={(e) => update(i, { description: e.target.value })} /></td>
              <td><input value={item.hsn ?? ""} onChange={(e) => update(i, { hsn: e.target.value })} /></td>
              <td><input value={item.unit ?? ""} placeholder="pcs" onChange={(e) => update(i, { unit: e.target.value })} /></td>
              <td><input type="number" min={0} step="any" value={item.quantity} onChange={(e) => update(i, { quantity: Number(e.target.value) })} /></td>
              <td><input type="number" min={0} step="any" value={item.unit_price} onChange={(e) => update(i, { unit_price: Number(e.target.value) })} /></td>
              <td className="num">{inr(lineAmount(item))}</td>
              <td><button type="button" className="btn ghost small" onClick={() => onChange(items.filter((_, idx) => idx !== i))}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ padding: 10 }}>
        <button type="button" className="btn small" onClick={() => onChange([...items, blankItem()])}>+ Add item</button>
      </div>
    </div>
  );
}

export function DocumentEditor({ kind, id }: { kind: Kind; id?: string }) {
  const router = useRouter();
  const base = kind === "quote" ? "/quotes" : "/invoices";
  const [doc, setDoc] = useState<Doc | null>(id ? null : { customer_state: "Delhi", items: [blankItem()], status: "Draft" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    api<Doc>(`${base}/${id}`).then(setDoc).catch((e: Error) => setError(e.message));
  }, [base, id]);

  const totals = useMemo(() => computeTotals(doc?.items ?? [], str(doc?.customer_state)), [doc]);

  if (!doc) return error ? <div className="error">{error}</div> : <p className="sub">Loading...</p>;

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setDoc({ ...doc, [key]: e.target.value });

  function payload() {
    const items = doc!.items.filter((it) => it.description.trim());
    const fields = ["customer_name", "phone", "email", "address", "city", "customer_state", "customer_gstin", "terms", "notes"];
    const extra = kind === "quote"
      ? ["company_name", "space_type", "service_type", "requirement", "valid_until", "status"]
      : ["invoice_date", "due_date", "amount_paid"];
    const body: Record<string, unknown> = { items };
    for (const key of [...fields, ...extra]) {
      const v = doc![key];
      if (v !== undefined && v !== "") body[key] = v;
      else if (v === "") body[key] = null;
    }
    return body;
  }

  async function save() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await api<Doc>(id ? `${base}/${id}` : base, { method: id ? "PUT" : "POST", body: JSON.stringify(payload()) });
      if (!id) {
        router.replace(`/admin${base}/${saved.id}`);
        return;
      }
      setDoc(saved);
      setNotice("Saved");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function makeBill() {
    setBusy(true);
    setError("");
    try {
      const bill = await api<Doc>("/invoices", { method: "POST", body: JSON.stringify({ quote_id: id }) });
      router.push(`/admin/invoices/${bill.id}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  const number = str(kind === "quote" ? doc.quote_number : doc.invoice_number);
  const title = number || (kind === "quote" ? (id ? "Lead (not priced yet)" : "New quotation") : "New GST bill");
  const pdfReady = Boolean(id && number);

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          <div className="row">
            <StatusBadge value={str(kind === "quote" ? doc.status : doc.payment_status)} />
            {kind === "quote" && !number && id && <span className="sub">Add items and set status to Draft, then save, to give it a QT number.</span>}
          </div>
        </div>
        <div className="row">
          {pdfReady && <a className="btn" href={`/api${base}/${id}/pdf`} target="_blank" rel="noreferrer">View PDF</a>}
          {pdfReady && <a className="btn" href={`/api${base}/${id}/pdf?download=1`}>Download PDF</a>}
          {kind === "quote" && pdfReady && <button className="btn" disabled={busy} onClick={makeBill}>Create GST bill</button>}
          <button className="btn primary" disabled={busy} onClick={save}>{busy ? "Saving..." : "Save"}</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      {notice && <div className="notice">{notice}</div>}

      {kind === "quote" && Boolean(doc.requirement || doc.service_type) && (
        <div className="card">
          <h2>Customer&apos;s request</h2>
          <p className="sub">{[doc.space_type, doc.service_type].filter(Boolean).map(str).join(" · ")}</p>
          <p style={{ whiteSpace: "pre-line", marginBottom: 0 }}>{str(doc.requirement)}</p>
        </div>
      )}

      <div className="card">
        <h2>Customer</h2>
        <div className="grid">
          <Field label="Name *"><input value={str(doc.customer_name)} onChange={set("customer_name")} /></Field>
          {kind === "quote" && <Field label="Company / Society"><input value={str(doc.company_name)} onChange={set("company_name")} /></Field>}
          <Field label="Phone"><input value={str(doc.phone)} onChange={set("phone")} /></Field>
          <Field label="Email"><input value={str(doc.email)} onChange={set("email")} /></Field>
          <Field label="Address"><input value={str(doc.address)} onChange={set("address")} /></Field>
          <Field label="City"><input value={str(doc.city)} onChange={set("city")} /></Field>
          <Field label="State (place of supply)">
            <input list="states" value={str(doc.customer_state)} onChange={set("customer_state")} />
            <datalist id="states">{STATES.map((s) => <option key={s} value={s} />)}</datalist>
          </Field>
          <Field label="Customer GSTIN"><input value={str(doc.customer_gstin)} onChange={set("customer_gstin")} /></Field>
        </div>
      </div>

      <div className="card">
        <h2>{kind === "quote" ? "Quotation details" : "Bill details"}</h2>
        <div className="grid">
          {kind === "quote" ? (
            <>
              <Field label="Status">
                <select value={str(doc.status)} onChange={set("status")}>
                  {QUOTE_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Valid until"><input type="date" value={str(doc.valid_until)} onChange={set("valid_until")} /></Field>
            </>
          ) : (
            <>
              <Field label="Bill date"><input type="date" value={str(doc.invoice_date)} onChange={set("invoice_date")} /></Field>
              <Field label="Due date"><input type="date" value={str(doc.due_date)} onChange={set("due_date")} /></Field>
              <Field label="Amount received (Rs.)">
                <input type="number" min={0} step="any" value={str(doc.amount_paid ?? 0)} onChange={set("amount_paid")} />
              </Field>
            </>
          )}
        </div>
      </div>

      <ItemsTable items={doc.items} onChange={(items) => setDoc({ ...doc, items })} />

      <div className="card totals">
        <div><span>Subtotal</span><span>{inr(totals.subtotal)}</span></div>
        {totals.gst_type === "CGST_SGST" ? (
          <>
            <div><span>CGST @ 9%</span><span>{inr(totals.cgst)}</span></div>
            <div><span>SGST @ 9%</span><span>{inr(totals.sgst)}</span></div>
          </>
        ) : (
          <div><span>IGST @ 18%</span><span>{inr(totals.igst)}</span></div>
        )}
        <div className="grand"><span>Total</span><span>{inr(totals.total_amount)}</span></div>
        {kind === "invoice" && (
          <div><span>Balance due</span><span>{inr(Math.max(0, totals.total_amount - Number(doc.amount_paid ?? 0)))}</span></div>
        )}
      </div>

      <div className="card grid">
        <Field label="Notes (printed)"><textarea value={str(doc.notes)} onChange={set("notes")} /></Field>
        <Field label="Terms & conditions (one per line; blank uses the standard terms)">
          <textarea rows={5} value={str(doc.terms)} onChange={set("terms")} />
        </Field>
      </div>
    </div>
  );
}
