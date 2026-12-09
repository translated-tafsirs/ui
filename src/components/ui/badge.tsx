import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide font-mono",
  {
    variants: {
      variant: {
        reviewed: "border-[var(--green)] text-[var(--green)] bg-transparent -rotate-1",
        unreviewed: "border-[var(--madder)] text-[var(--madder)] bg-transparent",
        neutral: "border-border text-muted-foreground bg-transparent",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
