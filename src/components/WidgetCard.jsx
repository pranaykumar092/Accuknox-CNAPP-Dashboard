import { X, BarChart3 } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import DonutWidget from './charts/DonutWidget'
import StackedBarWidget from './charts/StackedBarWidget'

export default function WidgetCard({ categoryId, widget }) {
  const removeWidget = useDashboardStore((state) => state.removeWidget)

  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-4 flex flex-col justify-between min-h-[210px] hover:border-text-muted/60 transition-colors group">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-sm font-semibold text-text-primary truncate">
            {widget.name}
          </h3>
          {widget.type === 'custom' && (
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-blurple/20 text-blurple font-medium shrink-0">
              Custom
            </span>
          )}
        </div>
        <button
          onClick={() => removeWidget(categoryId, widget.id)}
          title={`Remove ${widget.name}`}
          className="text-text-muted hover:text-critical hover:bg-surface-hover p-1 rounded-md transition-colors cursor-pointer shrink-0"
          aria-label={`Remove ${widget.name}`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {widget.type === 'donut' && widget.chartData && (
          <DonutWidget chartData={widget.chartData} />
        )}

        {widget.type === 'bar' && widget.chartData && (
          <StackedBarWidget chartData={widget.chartData} />
        )}

        {widget.type === 'empty' && (
          <div className="flex flex-col items-center justify-center gap-2 text-text-muted py-6">
            <BarChart3 className="w-10 h-10 opacity-40" strokeWidth={1.5} />
            <p className="text-xs font-medium">{widget.text}</p>
          </div>
        )}

        {widget.type === 'custom' && (
          <div className="flex flex-col justify-center gap-2 py-2">
            <p className="text-sm text-text-secondary leading-relaxed">
              {widget.text}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}