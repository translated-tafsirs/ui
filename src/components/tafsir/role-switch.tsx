"use client"
import { useRole } from "@/lib/changes"
import { cn } from "@/lib/utils"

// Demo-only: judges can't sign in, so they switch role here (D55). Laptop only.
export function RoleSwitch() {
  const [role, setRole] = useRole()
  return (
    <div role="radiogroup" aria-label="Demo role" className="inline-flex items-center gap-3">
      <span className="t-caption text-muted-foreground">Viewing as</span>
      <div className="inline-flex rounded-md border border-border bg-card p-0.5">
        {(["reviewer", "maintainer"] as const).map((r) => (
          <button key={r} type="button" role="radio" aria-checked={role === r} onClick={() => setRole(r)} className={cn("rounded-sm px-3.5 py-1.5 t-body-strong capitalize transition-colors", role === r ? "bg-forest text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{r}</button>
        ))}
      </div>
    </div>
  )
}
