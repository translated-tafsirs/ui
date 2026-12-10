import Link from "next/link";
import { getUser } from "@/lib/session";
import { hasRole, DEMO_PERSONAS, type Role } from "@/lib/roles";
import { DEMO_MODE } from "@/lib/session";

/** Top bar. The account button is always in the corner (team call). Menus stay in English (D142). Reader views are for everyone; the
 *  reviewer and maintainer links only appear for those roles. */
export default async function Nav({ current }: { current?: string }) {
  const user = await getUser();
  const aria = (k: string) => (current === k ? ({ "aria-current": "page" } as const) : {});
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="brand">Translated Tafsirs</Link>
        <nav className="links" aria-label="Main">
        <Link href="/read" className="link" {...aria("read")}>Read</Link>
        <Link href="/notes" className="link hide-m" {...aria("notes")}>My notes</Link>
        <Link href="/about" className="link hide-m" {...aria("about")}>About</Link>
        {!user || !hasRole(user.role, "reviewer") ? <Link href="/reviewer" className="link hide-m" {...aria("reviewer")}>Become a reviewer</Link> : null}
        {user && hasRole(user.role, "reviewer") ? <Link href="/review" className="link hide-m" {...aria("review")}>Review queue</Link> : null}
        </nav>
        <div className="right">
        {user ? (
          <details className="menu">
            <summary aria-label={`Account menu for ${user.name}`}><span className="avatar" aria-hidden="true">{user.initials}</span></summary>
            <div className="menu-panel">
              <div className="menu-head"><b>{user.name}</b><span className="muted small">{user.role === "reader" ? "Reader" : user.role === "reviewer" ? "Reviewer" : "Maintainer"}{user.demo ? " · demo" : ""}</span></div>
              <hr />
              <Link href="/notes">My notes</Link>
              <Link href="/suggestions">My suggestions</Link>
              {hasRole(user.role, "reviewer") ? <Link href="/review">Review queue</Link> : <Link href="/reviewer">Become a reviewer</Link>}
              {hasRole(user.role, "maintainer") ? <Link href="/merge">Ready to merge</Link> : null}
              {hasRole(user.role, "reviewer") ? <Link href="/review/raise">Raise a change</Link> : null}
              {DEMO_MODE ? (
                <>
                  <hr />
                  <form action="/api/demo-role" method="post" className="menu-head">
                    <span className="muted small">Demo only: view as</span>
                    <div className="row" style={{ marginTop: 8 }}>
                      {(Object.keys(DEMO_PERSONAS) as Role[]).map((r) => (
                        <button key={r} name="role" value={r} className={`chip${user.demo && user.role === r ? " on" : ""}`}>{r[0]!.toUpperCase() + r.slice(1)}</button>
                      ))}
                    </div>
                  </form>
                </>
              ) : null}
              <hr />
              <form action="/api/auth/logout" method="post"><button className="item">Sign out</button></form>
            </div>
          </details>
        ) : (
          <>
            <Link href="/sign-in?gate=generic&next=/read" className="btn">Sign in</Link>
            {DEMO_MODE ? (
              <details className="menu">
                <summary className="chip">Demo: view as</summary>
                <div className="menu-panel">
                  <form action="/api/demo-role" method="post" className="menu-head">
                    <span className="muted small">Judges: see every view without signing in.</span>
                    <div className="row" style={{ marginTop: 8 }}>
                      {(Object.keys(DEMO_PERSONAS) as Role[]).map((r) => <button key={r} name="role" value={r} className="chip">{r[0]!.toUpperCase() + r.slice(1)}</button>)}
                    </div>
                  </form>
                </div>
              </details>
            ) : null}
          </>
        )}
        </div>
      </div>
    </header>
  );
}
