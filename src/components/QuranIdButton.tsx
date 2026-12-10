import Link from "next/link";
/** "Sign in with [Quran ID logo]". The logo is the official on-light SVG supplied by Hammad (public/quran-id-on-light.svg), never redrawn. */
export default function QuranIdButton({ href, label = "Sign in with" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="btn btn-quran" aria-label={`${label} Quran ID`}>
      <span aria-hidden="true">{label}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/quran-id-on-light.svg" alt="" height={28} width={134} />
    </Link>
  );
}
