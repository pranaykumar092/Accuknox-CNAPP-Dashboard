import { useEffect, useRef } from 'react'
import { Search, Bell, ChevronRight } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function TopNavbar() {
  const searchQuery = useDashboardStore((state) => state.searchQuery)
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery)
  const searchInputRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="h-14 bg-canvas border-b border-border-subtle px-4 md:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs md:text-sm whitespace-nowrap">
        <span className="text-text-muted">Home</span>
        <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
        <span className="font-semibold text-text-primary">Dashboard V2</span>
      </div>

      {/* Global Search */}
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search anything..."
          className="w-full h-9 pl-9 pr-14 rounded-lg bg-surface-elevated border border-border-subtle text-xs md:text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-blurple transition-colors"
        />
        <span className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-medium text-text-muted bg-canvas px-1.5 py-0.5 rounded border border-border-subtle">
          Cmd+K
        </span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button
          className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>
        <div className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-surface border border-border-subtle ml-1">
          <div className="w-6 h-6 rounded-full bg-blurple text-white text-[11px] font-bold flex items-center justify-center">
            SA
          </div>
          <span className="text-xs font-medium text-text-secondary">
            SecOps Admin
          </span>
        </div>
      </div>
    </header>
  )
}