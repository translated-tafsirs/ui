import { cn } from "@/lib/utils"
export type ChangeStatus = "open" | "disputed" | "approved" | "merged"
const meta: Record<ChangeStatus, { label: string; dot: string }> = {
  open: { label: "Open", dot: "bg-foreground" },
  disputed: { label: "Disputed", dot: "bg-unreviewed" },
  approved: { label: "Approved, waiting to merge", dot: "bg-ochre-fill" },
  merged: { label: "Merged", dot: "bg-reviewed" },
}
// Figma: Status. Label always accompanies the dot, so colour is never the only signal.
export function Status({ status, className }: { status: ChangeStatus; className?: string }) {
  return <span className={cn("inline-flex items-center gap-2 t-body-strong", className)}><span className={cn("size-2 rounded-full", meta[status].dot)} aria-hidden />{meta[status].label}</span>
}
export function Tag({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "manual" | "ai" | "meaning" }) {
  const t = { neutral: "bg-muted", manual: "bg-muted", ai: "border border-ochre-fill bg-transparent", meaning: "bg-sage" }[tone]
  return <span className={cn("inline-flex rounded-sm px-2 py-0.5 t-caption", t)}>{children}</span>
}
