"use client";
import { useState } from "react";
import { api, shortDate } from "@/components/admin/api";
import { EmptyState, LoadMore, SearchBox, SkeletonRows } from "@/components/admin/ListParts";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { useList } from "@/components/admin/useList";

interface Ticket {
  id: string; ticket_id: string; customer_name: string; phone: string; address: string | null;
  service_category: string | null; issue_description: string; priority: string;
  assigned_technician: string | null; status: string; created_at: string;
}

const STATUSES = ["Open", "Assigned", "In Progress", "Resolved"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const FILTERS = ["Active", "All", ...STATUSES];

function TicketRow({ ticket, onChange }: { ticket: Ticket; onChange: (t: Ticket) => void }) {
  const [tech, setTech] = useState(ticket.assigned_technician ?? "");
  const [error, setError] = useState("");

  // Optimistic: show the change at once, then save. On failure put the old
  // values back and say why.
  async function patch(changes: Partial<Ticket>) {
    const before = ticket;
    setError("");
    onChange({ ...ticket, ...changes });
    try {
      onChange(await api<Ticket>(`/tickets/${ticket.ticket_id}`, { method: "PATCH", body: JSON.stringify(changes) }));
    } catch (e) {
      onChange(before);
      setTech(before.assigned_technician ?? "");
      setError(`Not saved: ${(e as Error).message}`);
    }
  }

  return (
    <tr>
      <td><strong>{ticket.ticket_id}</strong><div className="sub">{shortDate(ticket.created_at)}</div></td>
      <td>{ticket.customer_name}<div><a href={`tel:${ticket.phone}`}>{ticket.phone}</a></div><div className="sub">{ticket.address}</div></td>
      <td className="clip"><strong>{ticket.service_category}</strong>{"\n"}{ticket.issue_description}</td>
      <td>
        <select value={ticket.priority} aria-label="Priority" onChange={(e) => patch({ priority: e.target.value })}>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </td>
      <td>
        <div className="row" style={{ flexWrap: "nowrap" }}>
          <input value={tech} placeholder="Technician" aria-label="Technician" onChange={(e) => setTech(e.target.value)} style={{ minWidth: 120 }} />
          <button
            className="btn small"
            style={{ visibility: tech !== (ticket.assigned_technician ?? "") ? "visible" : "hidden" }}
            onClick={() => patch({ assigned_technician: tech || null })}
          >
            Save
          </button>
        </div>
        {error && <div className="error" style={{ marginTop: 6 }}>{error}</div>}
      </td>
      <td>
        <StatusBadge value={ticket.status} />
        <select value={ticket.status} aria-label="Status" onChange={(e) => patch({ status: e.target.value })} style={{ marginTop: 6 }}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </td>
    </tr>
  );
}

export default function TicketsPage() {
  const [filter, setFilter] = useState("Active");
  const [search, setSearch] = useState("");
  const path = filter === "All" ? "/tickets" : `/tickets?status=${encodeURIComponent(filter)}`;
  const { rows, setRows, error, hasMore, loadMore, loadingMore, searching } = useList<Ticket>(path, search);

  // A ticket resolved while "Active" is showing drops out of the list.
  function replace(updated: Ticket) {
    setRows((r) => r?.map((x) => (x.id === updated.id ? updated : x)).filter((x) => filter !== "Active" || x.status !== "Resolved") ?? null);
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Service Tickets</h1>
          <p className="sub">Customers track these on the website with their OCW number.</p>
        </div>
        <div className="row">
          {FILTERS.map((f) => (
            <button key={f} className={`btn small${f === filter ? " primary" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      <div className="toolbar">
        <SearchBox value={search} onChange={setSearch} placeholder="Search ticket no., name, phone or address" />
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Ticket</th><th>Customer</th><th>Issue</th><th>Priority</th><th>Technician</th><th>Status</th></tr></thead>
          <tbody>
            {rows ? rows.map((t) => <TicketRow key={t.id} ticket={t} onChange={replace} />) : !error && <SkeletonRows columns={6} />}
          </tbody>
        </table>
        {rows?.length === 0 && (
          <EmptyState
            searching={searching}
            title={filter === "Active" ? "No open tickets. All caught up." : "No tickets here."}
            hint="New complaints from the website's Book Service and Complaint forms appear here."
          />
        )}
        <LoadMore hasMore={hasMore} loading={loadingMore} onClick={loadMore} />
      </div>
    </>
  );
}
