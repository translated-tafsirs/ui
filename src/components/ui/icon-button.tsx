import * as React from "react"
import { cn } from "@/lib/utils"

// Figma: Icon button. 44px square. Needs an accessible name.
export const IconButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }>(
  ({ className, label, children, ...props }, ref) => (
    <button ref={ref} aria-label={label} title={label} className={cn("inline-flex size-11 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors duration-150 hover:bg-secondary disabled:opacity-40", className)} {...props}>
      {children}
    </button>
  )
)
IconButton.displayName = "IconButton"
