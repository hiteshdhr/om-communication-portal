"use client";
import Link from "next/link";
import { useState } from "react";
import { api, shortDate } from "@/components/admin/api";
import { EmptyState, LoadMore, SearchBox, SkeletonRows } from "@/components/admin/ListParts";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Lead {
  id: string; customer_name: string; company_name: string | null; phone: string; city: string | null;
  space_type: string | null; service_type: string | null; status: string; source: string; created_at: string;
}

const FILTERS = ["All", "New", "Contacted", "Lost"];

export default function LeadsPage() {
  const [filter, setFilter] = useState("New");
  const [search, setSearch] = useState("");
  const query = filter === "All" ? "?kind=leads" : `?kind=leads&status=${filter}`;
  const { rows, setRows, error, setError, hasMore, loadMore, loadingMore, searching } = useList<Lead>(`/quotes${query}`, search);

  // Optimistic: the row updates (or leaves the filtered list) immediately and
  // comes back if the save fails.
  async function setStatus(lead: Lead, status: string) {
    const before = rows;
    setError("");
    setRows((r) => r?.filter((x) => filter === "All" || x.id !== lead.id).map((x) => (x.id === lead.id ? { ...x, status } : x)) ?? null);
    try {
      await api(`/quotes/${lead.id}`, { method: "PUT", body: JSON.stringify({ status }) });
    } catch (e) {
      setRows(before);
      setError(`${lead.customer_name} was not updated: ${(e as Error).message}`);
    }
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
      <div className="toolbar">
        <SearchBox value={search} onChange={setSearch} placeholder="Search name, company, phone or city" />
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Received</th><th>Customer</th><th>Phone</th><th>Looking for</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {rows ? rows.map((l) => (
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
            )) : !error && <SkeletonRows columns={6} />}
          </tbody>
        </table>
        {rows?.length === 0 && (
          <EmptyState
            searching={searching}
            title={filter === "New" ? "No new leads. Everyone has been called." : "No leads here."}
            hint="Enquiries from the website's Get a Quote, Book Service and Contact forms appear here."
          />
        )}
        <LoadMore hasMore={hasMore} loading={loadingMore} onClick={loadMore} />
      </div>
    </>
  );
}
