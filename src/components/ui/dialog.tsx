"use client"
import * as RD from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import * as React from "react"
import { cn } from "@/lib/utils"

// Figma: Dialog (X and primary action, no Cancel, D100) and the Add-a-note Sheet.
export const Dialog = RD.Root
export const DialogTrigger = RD.Trigger
export function DialogContent({ title, description, children, side = false, className }: { title: string; description?: string; children: React.ReactNode; side?: boolean; className?: string }) {
  return (
    <RD.Portal>
      <RD.Overlay className="motion-fade fixed inset-0 z-40 bg-forest-deep/45" />
      <RD.Content className={cn("fixed z-50 bg-background p-8 shadow-xl focus-visible:outline-none", side ? "motion-slide right-0 top-0 h-full w-full max-w-[520px]" : "motion-rise left-1/2 top-1/3 w-[92vw] max-w-[440px] -translate-x-1/2 rounded-lg bg-card", className)}>
        <div className="mb-5 flex items-start gap-4">
          <div className="flex-1">
            <RD.Title className="t-display-m">{title}</RD.Title>
            {description && <RD.Description className="t-body text-muted-foreground mt-1">{description}</RD.Description>}
          </div>
          <RD.Close aria-label="Close" className="inline-flex size-10 items-center justify-center rounded-md hover:bg-secondary"><X size={20} /></RD.Close>
        </div>
        {children}
      </RD.Content>
    </RD.Portal>
  )
}
export const DialogClose = RD.Close
