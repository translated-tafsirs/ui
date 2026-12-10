export default function StatusBadge({ status }: { status: "open" | "approved" | "merged" | "disputed" }) {
  return <span className={`badge ${status}`}>{{ open: "Open", approved: "Approved", merged: "Merged", disputed: "Disputed" }[status]}</span>;
}
