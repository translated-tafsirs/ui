"use client"
import * as React from "react"

// Figma: Toast. Bottom of the screen, announces politely, closes on its own.
export function Toast({ message, action, onClose }: { message: string; action?: { label: string; href: string }; onClose?: () => void }) {
  React.useEffect(() => { if (!onClose) return; const t = setTimeout(onClose, 7000); return () => clearTimeout(t) }, [onClose])
  return (
    <div role="status" aria-live="polite" className="motion-toast fixed bottom-8 left-1/2 z-50 flex max-w-[92vw] items-center gap-4 rounded-lg bg-forest-deep px-5 py-3 text-sm text-primary-foreground shadow-lg">
      <span>{message}</span>
      {action && <a href={action.href} className="t-body-strong underline underline-offset-4 whitespace-nowrap">{action.label}</a>}
    </div>
  )
}
