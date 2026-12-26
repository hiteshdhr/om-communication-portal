"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, inr, shortDate } from "@/components/admin/api";
import { EmptyState, LoadMore, SearchBox, SkeletonRows } from "@/components/admin/ListParts";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Invoice {
  id: string; invoice_number: string; customer_name: string; city: string | null;
  total_amount: number; amount_paid: number; payment_status: string; invoice_date: string;
}

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const { rows, error, hasMore, loadMore, loadingMore, searching } = useList<Invoice>("/invoices", search);
  // Worked out on the server across every bill, not just the page on screen.
  const [outstanding, setOutstanding] = useState<number | null>(null);
  useEffect(() => {
    api<{ outstanding: number }>("/invoices?summary=1").then((s) => setOutstanding(s.outstanding)).catch(() => setOutstanding(null));
  }, []);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>GST Bills</h1>
          <p className="sub">
            Outstanding across all bills:{" "}
            {outstanding === null ? <span className="skeleton inline" /> : <strong>{inr(outstanding)}</strong>}
          </p>
        </div>
        <Link className="btn primary" href="/admin/invoices/new">New GST bill</Link>
      </div>
      <div className="toolbar">
        <SearchBox value={search} onChange={setSearch} placeholder="Search bill number, name or city" />
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Number</th><th>Customer</th><th>Date</th><th>Payment</th><th className="num">Total</th><th className="num">Received</th></tr></thead>
          <tbody>
            {rows ? rows.map((b) => (
              <tr key={b.id}>
                <td><Link href={`/admin/invoices/${b.id}`}><strong>{b.invoice_number}</strong></Link></td>
                <td>{b.customer_name}<div className="sub">{b.city}</div></td>
                <td>{shortDate(b.invoice_date)}</td>
                <td><StatusBadge value={b.payment_status} /></td>
                <td className="num">{inr(b.total_amount)}</td>
                <td className="num">{inr(b.amount_paid)}</td>
              </tr>
            )) : !error && <SkeletonRows columns={6} />}
          </tbody>
        </table>
        {rows?.length === 0 && (
          <EmptyState
            searching={searching}
            title="No bills yet."
            hint="Turn an approved quotation into a bill with Create GST bill, or start one here."
            action={{ label: "New GST bill", href: "/admin/invoices/new" }}
          />
        )}
        <LoadMore hasMore={hasMore} loading={loadingMore} onClick={loadMore} />
      </div>
    </>
  );
}
