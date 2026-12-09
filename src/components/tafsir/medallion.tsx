// The ayah medallion (v3, D80-D81): a hairline forest/ochre ring, never a solid
// colour block. The current ayah gets a slightly heavier ochre ring, not a fill.
export function Medallion({ label, current = false }: { label: string; current?: boolean }) {
  return (
    <div className="relative w-10 h-10 lg:w-11 lg:h-11 shrink-0" aria-hidden="true">
      <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full">
        <g
          stroke={current ? "var(--ochre-fill)" : "var(--forest)"}
          strokeWidth={current ? 1.5 : 1}
          fill="none"
        >
          <rect x="8" y="8" width="24" height="24" />
          <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" />
        </g>
      </svg>
      <span className="relative z-10 flex items-center justify-center w-full h-full font-mono text-[10px] font-semibold text-foreground">
        {label}
      </span>
    </div>
  )
}
