import Link from "next/link"
import * as React from "react"
import { cn } from "@/lib/utils"

// Figma: Text action. Icon plus a short label, sits right under the content it acts on.
type Props = { icon?: React.ReactNode; children: React.ReactNode; className?: string } &
  ({ href: string; onClick?: never } | { href?: undefined; onClick?: () => void })

export function TextAction({ icon, children, className, href, onClick }: Props) {
  const cls = cn("inline-flex items-center gap-1.5 py-1 t-body-strong text-forest underline-offset-4 hover:underline", className)
  return href ? <Link href={href} className={cls}>{icon}{children}</Link> : <button type="button" onClick={onClick} className={cls}>{icon}{children}</button>
}
