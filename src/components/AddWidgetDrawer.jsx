import { useEffect, useState } from 'react'
import { X, Search, PlusCircle, Check } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function AddWidgetDrawer() {
  const categories = useDashboardStore((state) => state.categories)
  const isDrawerOpen = useDashboardStore((state) => state.isDrawerOpen)
  const activeDrawerTab = useDashboardStore((state) => state.activeDrawerTab)
  const closeDrawer = useDashboardStore((state) => state.closeDrawer)
  const setActiveDrawerTab = useDashboardStore((state) => state.setActiveDrawerTab)
  const addWidget = useDashboardStore((state) => state.addWidget)
  const applyVisibilityChanges = useDashboardStore(
    (state) => state.applyVisibilityChanges
  )

  const [draftVisibility, setDraftVisibility] = useState({})
  const [drawerSearch, setDrawerSearch] = useState('')
  const [widgetName, setWidgetName] = useState('')
  const [widgetText, setWidgetText] = useState('')
  const [error, setError] = useState('')

  // Sync draft checkbox state whenever the drawer opens
  useEffect(() => {
    if (isDrawerOpen) {
      const initialMap = {}
      categories.forEach((cat) => {
        cat.widgets.forEach((w) => {
          initialMap[w.id] = w.visible
        })
      })
      setDraftVisibility(initialMap)
      setDrawerSearch('')
      setWidgetName('')
      setWidgetText('')
      setError('')
    }
  }, [isDrawerOpen, categories])

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) closeDrawer()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isDrawerOpen, closeDrawer])

  if (!isDrawerOpen) return null

  const activeCategory =
    categories.find((cat) => cat.id === activeDrawerTab) || categories[0]

  const filteredWidgets = activeCategory.widgets.filter((w) =>
    w.name.toLowerCase().includes(drawerSearch.trim().toLowerCase())
  )

  const handleToggle = (widgetId) => {
    setDraftVisibility((prev) => ({
      ...prev,
      [widgetId]: !prev[widgetId],
    }))
  }

  const handleAddCustomWidget = (e) => {
    e.preventDefault()
    if (!widgetName.trim()) {
      setError('Please enter a widget name.')
      return
    }
    addWidget(activeCategory.id, widgetName, widgetText)
    setWidgetName('')
    setWidgetText('')
    setError('')
  }

  const handleConfirm = () => {
    applyVisibilityChanges(draftVisibility)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dimmed backdrop */}
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer panel */}
      <aside className="relative w-full max-w-[460px] h-full bg-surface border-l border-border-subtle flex flex-col shadow-2xl z-10">
        {/* Top bar */}
        <div className="h-14 bg-blurple px-5 flex items-center justify-between shrink-0">
          <h2 className="text-sm font-semibold text-white tracking-wide">
            Add Widget
          </h2>
          <button
            onClick={closeDrawer}
            className="text-white/80 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Add Widget drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          <p className="text-xs text-text-secondary">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Category Tabs */}
          <div className="flex items-center gap-5 border-b border-border-subtle">
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory.id
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveDrawerTab(cat.id)
                    setDrawerSearch('')
                    setError('')
                  }}
                  className={`pb-2.5 text-xs font-semibold transition-colors cursor-pointer relative ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {cat.tabLabel}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blurple rounded-t-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Search inside active tab */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={drawerSearch}
              onChange={(e) => setDrawerSearch(e.target.value)}
              placeholder={`Filter widgets in ${activeCategory.tabLabel}...`}
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-canvas border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-blurple transition-colors"
            />
          </div>

          {/* Widget Checklist */}
          <div className="space-y-2">
            {filteredWidgets.length > 0 ? (
              filteredWidgets.map((widget) => {
                const isChecked = !!draftVisibility[widget.id]
                return (
                  <label
                    key={widget.id}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                      isChecked
                        ? 'bg-surface-elevated border-blurple/60'
                        : 'bg-canvas/40 border-border-subtle hover:bg-surface-elevated/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggle(widget.id)}
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-blurple border-blurple text-white'
                            : 'bg-canvas border-border-subtle'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="text-xs font-medium text-text-primary truncate">
                        {widget.name}
                      </span>
                    </div>

                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-canvas text-text-muted border border-border-subtle shrink-0">
                      {widget.type}
                    </span>
                  </label>
                )
              })
            ) : (
              <div className="text-center py-6 px-4 rounded-lg border border-dashed border-border-subtle text-xs text-text-muted">
                No widgets in {activeCategory.tabLabel} yet. Create one below!
              </div>
            )}
          </div>

          {/* Inline Create Custom Widget Form */}
          <form
            onSubmit={handleAddCustomWidget}
            className="bg-surface-elevated border border-border-subtle rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-text-primary">
                Create Custom Widget
              </h3>
              <span className="text-[10px] font-medium text-text-muted bg-canvas px-2 py-0.5 rounded border border-border-subtle">
                {activeCategory.tabLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-text-secondary">
                Widget Name
              </label>
              <input
                type="text"
                value={widgetName}
                onChange={(e) => {
                  setWidgetName(e.target.value)
                  if (error) setError('')
                }}
                placeholder="e.g., Public S3 Buckets"
                className="w-full h-9 px-3 rounded-lg bg-canvas border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-blurple transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-text-secondary">
                Widget Text
              </label>
              <input
                type="text"
                value={widgetText}
                onChange={(e) => setWidgetText(e.target.value)}
                placeholder="Enter metric summary or alert note"
                className="w-full h-9 px-3 rounded-lg bg-canvas border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-blurple transition-colors"
              />
            </div>

            {error && <p className="text-[11px] text-critical">{error}</p>}

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle text-xs font-medium text-text-primary transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-blurple" />
              Add to Category
            </button>
          </form>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-3.5 bg-canvas/80 border-t border-border-subtle flex items-center justify-end gap-2.5 shrink-0">
          <button
            onClick={closeDrawer}
            className="px-4 py-2 rounded-lg border border-border-subtle text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-5 py-2 rounded-lg bg-blurple hover:bg-blurple-hover text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </aside>
    </div>
  )
}