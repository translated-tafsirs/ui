// Ayah medallion (D104): concentric rings with the ayah reference inside.
export function Medallion({ label, size = 48 }: { label: string; size?: number }) {
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="absolute inset-0" fill="none">
        <circle cx="24" cy="24" r="22.5" stroke="var(--ochre-fill)" strokeWidth="1" />
        <circle cx="24" cy="24" r="18.5" stroke="var(--ochre-fill)" strokeWidth="1" opacity="0.7" />
        <circle cx="24" cy="24" r="14.5" stroke="var(--ochre-fill)" strokeWidth="1" opacity="0.45" />
      </svg>
      <span className="relative t-caption font-semibold text-foreground">{label}</span>
    </span>
  )
}
