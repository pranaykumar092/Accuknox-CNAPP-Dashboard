import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

export default function DonutWidget({ chartData }) {
  const { total, totalLabel, segments } = chartData

  return (
    <div className="flex items-center gap-6 h-full">
      <div className="relative w-32 h-32 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={segments}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={56}
              stroke="none"
              startAngle={90}
              endAngle={-270}
            >
              {segments.map((seg) => (
                <Cell key={seg.label} fill={seg.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e1f22',
                border: '1px solid #3f4147',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#f2f3f5',
              }}
              itemStyle={{ color: '#f2f3f5' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-bold text-text-primary leading-tight tabular-nums">
            {total}
          </span>
          <span className="text-[11px] text-text-muted">{totalLabel}</span>
        </div>
      </div>

      <ul className="flex flex-col gap-2 text-xs text-text-secondary min-w-0">
        {segments.map((seg) => (
          <li key={seg.label} className="flex items-center gap-2 truncate">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: seg.color }}
            />
            <span className="truncate">
              {seg.label} ({seg.value})
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}