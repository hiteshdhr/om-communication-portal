"use client";
import Link from "next/link";
import { inr, shortDate } from "@/components/admin/api";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Invoice {
  id: string; invoice_number: string; customer_name: string; city: string | null;
  total_amount: number; amount_paid: number; payment_status: string; invoice_date: string;
}

export default function InvoicesPage() {
  const { rows, error } = useList<Invoice>("/invoices");
  const outstanding = rows?.reduce((sum, r) => sum + Math.max(0, Number(r.total_amount) - Number(r.amount_paid)), 0) ?? 0;
  return (
    <>
      <div className="page-head">
        <div>
          <h1>GST Bills</h1>
          <p className="sub">Outstanding across all bills: <strong>{inr(outstanding)}</strong></p>
        </div>
        <Link className="btn primary" href="/admin/invoices/new">New GST bill</Link>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Number</th><th>Customer</th><th>Date</th><th>Payment</th><th className="num">Total</th><th className="num">Received</th></tr></thead>
          <tbody>
            {rows?.map((b) => (
              <tr key={b.id}>
                <td><Link href={`/admin/invoices/${b.id}`}><strong>{b.invoice_number}</strong></Link></td>
                <td>{b.customer_name}<div className="sub">{b.city}</div></td>
                <td>{shortDate(b.invoice_date)}</td>
                <td><StatusBadge value={b.payment_status} /></td>
                <td className="num">{inr(b.total_amount)}</td>
                <td className="num">{inr(b.amount_paid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows?.length === 0 && <div className="empty">No bills yet.</div>}
        {!rows && !error && <div className="empty">Loading...</div>}
      </div>
    </>
  );
}
