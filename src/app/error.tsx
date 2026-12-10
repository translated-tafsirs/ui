"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (<div className="narrow" style={{ paddingTop: 72 }}><p className="eyebrow">Something went wrong</p><h1>This page didn&apos;t load</h1><p className="muted">Nothing you wrote has been lost. Try again, or go back to reading.</p><div className="row"><button className="btn btn-primary" onClick={reset}>Try again</button><a className="btn" href="/read">Back to reading</a></div></div>);
}
