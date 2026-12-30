export default function StackedBarWidget({ chartData }) {
  const { total, totalLabel, segments } = chartData
  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1

  return (
    <div className="flex flex-col justify-center gap-4 h-full">
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-text-primary tabular-nums">
          {total}
        </span>
        <span className="text-xs text-text-muted">{totalLabel}</span>
      </div>

      <div className="w-full h-3 rounded-full bg-surface-hover overflow-hidden flex">
        {segments.map((seg) => {
          const widthPct = (seg.value / sum) * 100
          return (
            <div
              key={seg.label}
              style={{ width: `${widthPct}%`, backgroundColor: seg.color }}
              title={`${seg.label}: ${seg.value}`}
              className="h-full transition-all"
            />
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-text-secondary">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2 truncate">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: seg.color }}
            />
            <span className="truncate">
              {seg.label} ({seg.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}