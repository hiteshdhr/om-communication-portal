import Link from "next/link";
import { adminDb } from "@/lib/supabase/admin";

async function count(table: string, column: string, values: string[]) {
  const { count: n } = await adminDb().from(table).select("id", { count: "exact", head: true }).in(column, values);
  return n ?? 0;
}

export default async function Overview() {
  const [newLeads, openQuotes, unpaid, openTickets, critical] = await Promise.all([
    count("leads_quotes", "status", ["New"]),
    count("leads_quotes", "status", ["Draft", "Sent"]),
    count("invoices", "payment_status", ["Unpaid", "Partial"]),
    count("tickets", "status", ["Open", "Assigned", "In Progress"]),
    adminDb()
      .from("tickets")
      .select("id", { count: "exact", head: true })
      .eq("priority", "Critical")
      .neq("status", "Resolved")
      .then((r) => r.count ?? 0),
  ]);

  const stats = [
    { label: "New leads to call", value: newLeads, href: "/admin/leads" },
    { label: "Quotes awaiting reply", value: openQuotes, href: "/admin/quotes" },
    { label: "Bills not fully paid", value: unpaid, href: "/admin/invoices" },
    { label: "Open service tickets", value: openTickets, href: "/admin/tickets" },
    { label: "Critical tickets open", value: critical, href: "/admin/tickets" },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Overview</h1>
          <p className="sub">What needs attention today</p>
        </div>
        <div className="row">
          <Link className="btn" href="/admin/quotes/new">New quotation</Link>
          <Link className="btn primary" href="/admin/invoices/new">New GST bill</Link>
        </div>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card" style={{ color: "inherit", textDecoration: "none" }}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
