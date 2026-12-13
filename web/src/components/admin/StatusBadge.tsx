const TONES: Record<string, string> = {
  New: "red", Open: "red", Unpaid: "red", Critical: "red",
  Contacted: "blue", Draft: "amber", Assigned: "blue", "In Progress": "blue", Partial: "amber", High: "amber",
  Sent: "blue", Approved: "green", Resolved: "green", Paid: "green", Medium: "amber",
};

export function StatusBadge({ value }: { value: string | null | undefined }) {
  if (!value) return null;
  return <span className={`badge ${TONES[value] ?? ""}`}>{value}</span>;
}
