import { Badge } from "@/components/ui/badge"

// Trust stamp (D60, D68): names the reviewer and date first, says exactly what the AI did.
// Never a bare "AI" badge — that lowers trust (PNAS Nexus 2024, logged D72's sibling finding D60).
export function TrustStamp({ reviewed }: { reviewed: { by: string; date: string } | null }) {
  if (reviewed) {
    return (
      <Badge variant="reviewed">
        Reviewed · {reviewed.by} · {reviewed.date}
      </Badge>
    )
  }
  return <Badge variant="unreviewed">Not yet reviewed · AI translation</Badge>
}
