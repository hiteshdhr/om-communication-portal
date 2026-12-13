"use client";
import Link from "next/link";
import { inr, shortDate } from "@/components/admin/api";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Quote {
  id: string; quote_number: string; customer_name: string; city: string | null;
  status: string; total_amount: number; updated_at: string;
}

export default function QuotesPage() {
  const { rows, error } = useList<Quote>("/quotes?kind=quotes");
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Quotations</h1>
          <p className="sub">QT numbers are assigned automatically when a quote is first saved.</p>
        </div>
        <Link className="btn primary" href="/admin/quotes/new">New quotation</Link>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Number</th><th>Customer</th><th>Updated</th><th>Status</th><th className="num">Total</th></tr></thead>
          <tbody>
            {rows?.map((q) => (
              <tr key={q.id}>
                <td><Link href={`/admin/quotes/${q.id}`}><strong>{q.quote_number}</strong></Link></td>
                <td>{q.customer_name}<div className="sub">{q.city}</div></td>
                <td>{shortDate(q.updated_at)}</td>
                <td><StatusBadge value={q.status} /></td>
                <td className="num">{inr(q.total_amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows?.length === 0 && <div className="empty">No quotations yet.</div>}
        {!rows && !error && <div className="empty">Loading...</div>}
      </div>
    </>
  );
}
