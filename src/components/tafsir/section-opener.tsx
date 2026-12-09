// The eight-point star band that opens each section (D58). Pure SVG, no text — never needs translating.
export function SectionOpener({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-full h-10 lg:h-14 ${className}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="star-band" width="40" height="40" patternUnits="userSpaceOnUse">
          <g stroke="var(--lapis)" strokeWidth="1.5" fill="none">
            <rect x="8" y="8" width="24" height="24" />
            <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star-band)" />
      <g transform="translate(30,2)">
        <rect x="8" y="8" width="24" height="24" fill="var(--saffron)" stroke="var(--lapis)" strokeWidth="1.5" />
        <rect x="8" y="8" width="24" height="24" fill="var(--saffron)" stroke="var(--lapis)" strokeWidth="1.5" transform="rotate(45 20 20)" />
      </g>
    </svg>
  )
}
