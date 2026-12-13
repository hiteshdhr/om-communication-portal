"use client";
import Link from "next/link";
import { useState } from "react";
import { api, shortDate } from "@/components/admin/api";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Lead {
  id: string; customer_name: string; company_name: string | null; phone: string; city: string | null;
  space_type: string | null; service_type: string | null; status: string; source: string; created_at: string;
}

const FILTERS = ["All", "New", "Contacted", "Lost"];

export default function LeadsPage() {
  const [filter, setFilter] = useState("New");
  const query = filter === "All" ? "?kind=leads" : `?kind=leads&status=${filter}`;
  const { rows, setRows, error } = useList<Lead>(`/quotes${query}`);

  async function setStatus(lead: Lead, status: string) {
    await api(`/quotes/${lead.id}`, { method: "PUT", body: JSON.stringify({ status }) });
    setRows((r) => r?.filter((x) => filter === "All" || x.id !== lead.id).map((x) => (x.id === lead.id ? { ...x, status } : x)) ?? null);
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Leads</h1>
          <p className="sub">Enquiries from the website forms. Open one to price it as a quotation.</p>
        </div>
        <div className="row">
          {FILTERS.map((f) => (
            <button key={f} className={`btn small${f === filter ? " primary" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Received</th><th>Customer</th><th>Phone</th><th>Looking for</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {rows?.map((l) => (
              <tr key={l.id}>
                <td>{shortDate(l.created_at)}</td>
                <td><strong>{l.customer_name}</strong><div className="sub">{[l.company_name, l.city].filter(Boolean).join(", ")}</div></td>
                <td><a href={`tel:${l.phone}`}>{l.phone}</a></td>
                <td className="clip">{[l.space_type, l.service_type].filter(Boolean).join(" · ")}</td>
                <td><StatusBadge value={l.status} /></td>
                <td>
                  <div className="row">
                    <Link className="btn small primary" href={`/admin/quotes/${l.id}`}>Open / quote</Link>
                    {l.status === "New" && <button className="btn small" onClick={() => setStatus(l, "Contacted")}>Mark contacted</button>}
                    {l.status !== "Lost" && <button className="btn small ghost" onClick={() => setStatus(l, "Lost")}>Close</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows?.length === 0 && <div className="empty">No leads here.</div>}
        {!rows && !error && <div className="empty">Loading...</div>}
      </div>
    </>
  );
}
