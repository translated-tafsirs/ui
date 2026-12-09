// Arches without the lamp (D104). Three nested arches, fading inwards. viewBox matches Figma Emblem/Arches.
export function Arches({ className = "", strokeWidth = 1.25 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 200 240" fill="none" className={className} aria-hidden="true">
      <g stroke="var(--ochre-fill)" strokeWidth={strokeWidth} strokeLinecap="round">
        <path d="M30 240 V125 C30 80 60 55 100 30 C140 55 170 80 170 125 V240" />
        <path d="M48 240 V128 C48 92 72 72 100 52 C128 72 152 92 152 128 V240" opacity="0.75" />
        <path d="M66 240 V131 C66 104 84 89 100 74 C116 89 134 104 134 131 V240" opacity="0.55" />
      </g>
    </svg>
  )
}

// Low-opacity watermark for secondary pages (D118). Behind content, partly off the edge.
export function Watermark({ className = "" }: { className?: string }) {
  return <Arches className={`pointer-events-none absolute w-[520px] opacity-[0.12] ${className}`} strokeWidth={1.5} />
}

// Arch lattice behind the Home hero, fading downward.
export function ArchLattice() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden" style={{ maskImage: "linear-gradient(to bottom, black 20%, transparent 95%)", WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent 95%)" }}>
      <div className="flex w-[1700px] -translate-x-[130px] gap-8 pt-0">
        {Array.from({ length: 8 }).map((_, i) => <Arches key={i} className="w-[240px] shrink-0 opacity-70" />)}
      </div>
    </div>
  )
}
