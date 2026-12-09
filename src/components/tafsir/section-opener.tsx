// The section-opener band (D58, revised v3 D80-D81): a dark forest ground with
// thin gold linework — foil-like, not a flat tiled fill — plus a soft grain.
// Replaces the solid lapis/saffron star-tile pattern.
export function SectionOpener({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-12 lg:h-16 overflow-hidden paper-grain ${className}`} style={{ background: "var(--forest-deep)" }}>
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="hairline" width="56" height="56" patternUnits="userSpaceOnUse">
            <g stroke="var(--ochre-fill)" strokeWidth="0.75" fill="none" opacity="0.55">
              <rect x="12" y="12" width="32" height="32" />
              <rect x="12" y="12" width="32" height="32" transform="rotate(45 28 28)" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hairline)" />
      </svg>
      <svg viewBox="0 0 56 56" className="absolute top-1/2 start-8 -translate-y-1/2 w-9 h-9 lg:w-12 lg:h-12" aria-hidden="true">
        <g stroke="var(--ochre-fill)" strokeWidth="1" fill="none">
          <rect x="12" y="12" width="32" height="32" />
          <rect x="12" y="12" width="32" height="32" transform="rotate(45 28 28)" />
        </g>
      </svg>
    </div>
  )
}
