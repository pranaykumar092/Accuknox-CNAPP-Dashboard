import { Plus } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import WidgetCard from './WidgetCard'

export default function CategorySection({ category }) {
  const searchQuery = useDashboardStore((state) => state.searchQuery)
  const openDrawer = useDashboardStore((state) => state.openDrawer)

  const q = searchQuery.trim().toLowerCase()
  const visibleWidgets = category.widgets.filter((w) => {
    if (!w.visible) return false
    if (!q) return true
    return (
      w.name.toLowerCase().includes(q) ||
      (w.text && w.text.toLowerCase().includes(q))
    )
  })

  // Hide empty categories while actively searching if nothing matches
  if (q && visibleWidgets.length === 0) return null

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold text-text-primary tracking-wide">
        {category.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleWidgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            categoryId={category.id}
            widget={widget}
          />
        ))}

        {/* Empty dashed placeholder slot */}
        <button
          onClick={() => openDrawer(category.id)}
          className="bg-surface/40 border border-dashed border-border-subtle hover:border-blurple hover:bg-surface/80 rounded-xl min-h-[210px] flex items-center justify-center transition-colors cursor-pointer group"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated border border-border-subtle text-xs font-medium text-text-secondary group-hover:text-text-primary group-hover:border-blurple/60 transition-colors">
            <Plus className="w-4 h-4" />
            Add Widget
          </span>
        </button>
      </div>
    </section>
  )
}