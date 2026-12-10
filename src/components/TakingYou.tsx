"use client";
import { useEffect } from "react";
import { TAKING_YOU_DELAY_MS } from "@/lib/gates";
/** After 2.5 s, send the tab to /api/auth/login, which redirects to Quran ID. The link is there for people who don't want to wait. */
export default function TakingYou({ next }: { next: string }) {
  const href = `/api/auth/login?next=${encodeURIComponent(next)}`;
  useEffect(() => { // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- /api/auth/login is a route handler that redirects off-site
    const t = setTimeout(() => { window.location.assign(href); }, TAKING_YOU_DELAY_MS); return () => clearTimeout(t); }, [href]);
  return (
    <>
      <h1 style={{ fontSize: 30 }}>Taking you to Quran.com</h1>
      <p className="muted">You&apos;ll sign in there with Quran ID, then come straight back. We never see your password.</p>
      <p role="status" aria-live="polite" className="small muted">Opening Quran.com…</p>
      <a href={href} className="btn">Go now</a>
    </>
  );
}
