"use client"
import * as RT from "@radix-ui/react-tabs"
import * as React from "react"
import { cn } from "@/lib/utils"

// Figma: Tab. Active tab has an ochre underline, count is optional.
export const Tabs = RT.Root
export const TabsList = ({ className, ...p }: React.ComponentProps<typeof RT.List>) => <RT.List className={cn("flex border-b border-border", className)} {...p} />
export const TabsContent = RT.Content
export function TabsTrigger({ count, children, ...p }: React.ComponentProps<typeof RT.Trigger> & { count?: number }) {
  return (
    <RT.Trigger className="relative px-4 py-3 t-body-strong text-muted-foreground transition-colors data-[state=active]:text-foreground after:absolute after:inset-x-3 after:bottom-[-1px] after:h-0.5 after:bg-transparent data-[state=active]:after:bg-ochre-fill" {...p}>
      {children}{count !== undefined && <span className="ms-2 rounded-sm bg-muted px-1.5 t-caption">{count}</span>}
    </RT.Trigger>
  )
}
