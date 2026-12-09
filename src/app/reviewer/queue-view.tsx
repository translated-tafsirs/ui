"use client"
import * as React from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Status, Tag } from "@/components/ui/status"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RoleSwitch } from "@/components/tafsir/role-switch"
import { useChanges } from "@/lib/changes"

// Changes queue (Figma 19:619). One combined "Change" object (D71). Reviewer and maintainer are laptop only.
export function QueueView() {
  const { changes, reset } = useChanges()
  const [tab, setTab] = React.useState("open")
  const rows = changes.filter((c) => tab === "all" || (tab === "open" ? c.status === "open" || c.status === "disputed" : c.status === tab))
  const count = (s: string) => changes.filter((c) => (s === "open" ? c.status === "open" || c.status === "disputed" : c.status === s)).length
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 pt-12">
      <div className="mb-3 flex items-center gap-4"><RoleSwitch /><button type="button" onClick={reset} className="t-caption text-forest underline underline-offset-2">Reset demo</button></div>
      <header className="flex items-end gap-6 pb-6">
        <div className="flex-1"><h1 className="t-display-xl">Changes</h1><p className="t-body text-muted-foreground mt-2">Suggestions and flags on the English Ibn Kathir translation.</p></div>
        <Button asChild><Link href="/reviewer/new"><Plus size={18} strokeWidth={1.75} />Raise a change</Link></Button>
      </header>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList><TabsTrigger value="open" count={count("open")}>Open</TabsTrigger><TabsTrigger value="approved" count={count("approved")}>Approved</TabsTrigger><TabsTrigger value="merged" count={count("merged")}>Merged</TabsTrigger><TabsTrigger value="all">All</TabsTrigger></TabsList>
      </Tabs>
      <ul className="mt-2 divide-y divide-border border-b border-border stagger">
        {rows.map((c) => (
          <li key={c.id}>
            <Link href={`/reviewer/${c.id}`} className="grid grid-cols-[84px_1fr_auto] items-center gap-6 px-2 py-5 transition-colors duration-150 hover:bg-card md:grid-cols-[84px_1fr_200px_120px]">
              <span className="t-body-strong tabular-nums">1:{c.ref.split(":")[1]}</span>
              <span><span className="t-body-strong block">{c.summary}</span><span className="t-caption text-muted-foreground">{c.kind === "fix" ? "Suggested fix" : "Flag"} by {c.by} · {c.age === "now" ? "just now" : `${c.age} ago`}</span></span>
              <span className="hidden md:block"><Status status={c.status} /></span>
              <span className="justify-self-end"><Tag>{c.type}</Tag></span>
            </Link>
          </li>
        ))}
        {!rows.length && <li className="py-16 text-center t-body text-muted-foreground">Nothing here. When someone raises a change it shows up in this list.</li>}
      </ul>
    </main>
  )
}
