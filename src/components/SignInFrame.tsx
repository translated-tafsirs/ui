import Shell from "./Shell";
/** Shared layout for every sign page: big half-shown arches on the left, one centred card, reassurance line under it (Hammad's reference image, 10 Dec). */
export default function SignInFrame({ children, below = "You can read everything without an account." }: { children: React.ReactNode; below?: string }) {
  return (
    <Shell>
      <div className="signin-page">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/arches.svg" alt="" className="arches" />
        <div className="card signin-card float-in">{children}</div>
        <p className="muted small" style={{ textAlign: "center", marginTop: 20, position: "relative" }}>{below}</p>
      </div>
    </Shell>
  );
}
