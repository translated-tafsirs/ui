"use client"
import * as React from "react"

// Demo state lives in localStorage so judges can click through without signing in.
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = React.useState<T>(initial)
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) setValue(JSON.parse(raw)) } catch {}
    setReady(true)
  }, [key])
  const set = React.useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next
      try { localStorage.setItem(key, JSON.stringify(v)) } catch {}
      return v
    })
  }, [key])
  return [value, set, ready] as const
}
