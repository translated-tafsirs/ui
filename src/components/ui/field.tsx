import * as React from "react"
import { cn } from "@/lib/utils"

const base = "w-full rounded-md border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-shadow"

export function Field({ label, helper, children }: { label: string; helper?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="t-body-strong block mb-1.5">{label}</span>
      {children}
      {helper && <span className="t-caption text-muted-foreground block mt-1.5">{helper}</span>}
    </label>
  )
}
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...p }, ref) => <select ref={ref} className={cn(base, "h-11", className)} {...p} />)
Select.displayName = "Select"
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, ref) => <input ref={ref} className={cn(base, "h-11", className)} {...p} />)
Input.displayName = "Input"
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, ref) => <textarea ref={ref} className={cn(base, "py-2.5 min-h-28", className)} {...p} />)
Textarea.displayName = "Textarea"
