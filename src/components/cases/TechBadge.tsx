interface TechBadgeProps {
  technology: string
  compact?: boolean
}

export function TechBadge({ technology, compact = false }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-white/[0.09] bg-slate-900/80 font-mono font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-slate-800/90 hover:text-white ${
        compact ? 'px-2.5 py-0.5 text-xs' : 'px-2.5 py-1 text-xs'
      }`}
    >
      {technology}
    </span>
  )
}
