"use client";
import Link from "next/link";

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      type="search"
      className="search"
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// Grey placeholder rows with the same height as real ones, so the table does
// not jump when the data arrives.
export function SkeletonRows({ columns, rows = 6 }: { columns: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <tr key={r} aria-hidden="true">
          {Array.from({ length: columns }, (_, c) => (
            <td key={c}><span className="skeleton" style={{ width: `${50 + ((r + c) % 4) * 12}%` }} /></td>
          ))}
        </tr>
      ))}
    </>
  );
}

export interface EmptyAction { label: string; href: string }

export function EmptyState({ searching, title, hint, action }: { searching: boolean; title: string; hint: string; action?: EmptyAction }) {
  if (searching) {
    return (
      <div className="empty">
        <strong>No matches.</strong>
        <p>Check the spelling, or search by phone number or document number instead.</p>
      </div>
    );
  }
  return (
    <div className="empty">
      <strong>{title}</strong>
      <p>{hint}</p>
      {action && <Link className="btn primary" href={action.href}>{action.label}</Link>}
    </div>
  );
}

export function LoadMore({ hasMore, loading, onClick }: { hasMore: boolean; loading: boolean; onClick: () => void }) {
  if (!hasMore) return null;
  return (
    <div className="load-more">
      <button className="btn" disabled={loading} onClick={onClick}>{loading ? "Loading…" : "Load more"}</button>
    </div>
  );
}
