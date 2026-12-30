import { useEffect, useRef, useState } from 'react'
import { Plus, RefreshCw, MoreVertical, Clock, ChevronDown } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

export default function DashboardHeader() {
  const openDrawer = useDashboardStore((state) => state.openDrawer)
  const resetDashboard = useDashboardStore((state) => state.resetDashboard)
  const [showResetToast, setShowResetToast] = useState(false)
  const [isDateMenuOpen, setIsDateMenuOpen] = useState(false)
  const [selectedDateRange, setSelectedDateRange] = useState('Last 2 days')
  const dateMenuRef = useRef(null)
  const toastTimeoutRef = useRef(null)

  useEffect(() => {
    if (!isDateMenuOpen) return

    const handleClickOutside = (event) => {
      if (!dateMenuRef.current?.contains(event.target)) {
        setIsDateMenuOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsDateMenuOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isDateMenuOpen])

  useEffect(
    () => () => {
      clearTimeout(toastTimeoutRef.current)
    },
    []
  )

  const handleReset = () => {
    resetDashboard()
    setShowResetToast(true)
    clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = setTimeout(() => setShowResetToast(false), 2500)
  }

  const dateRanges = ['Last 2 days', 'Last 7 days', 'Last 30 days']

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <h1 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">
        CNAPP Dashboard
      </h1>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => openDrawer('cspm')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blurple hover:bg-blurple-hover text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Add Widget
          <Plus className="w-4 h-4" />
        </button>

        <button
          onClick={handleReset}
          title="Reset dashboard to default"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-surface-hover text-xs font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reset
        </button>

        <button
          className="p-2 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
          aria-label="More options"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        <div className="relative" ref={dateMenuRef}>
          <button
            type="button"
            onClick={() => setIsDateMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={isDateMenuOpen}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border-subtle text-xs font-medium text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-blurple" />
            <span>{selectedDateRange}</span>
            <ChevronDown className="w-3.5 h-3.5 text-text-muted" />
          </button>
          {isDateMenuOpen && (
            <div
              role="menu"
              aria-label="Date range"
              className="absolute right-0 top-full z-40 mt-2 min-w-full overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-xl"
            >
              {dateRanges.map((range) => (
                <button
                  key={range}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selectedDateRange === range}
                  onClick={() => {
                    setSelectedDateRange(range)
                    setIsDateMenuOpen(false)
                  }}
                  className={`block w-full whitespace-nowrap px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    selectedDateRange === range
                      ? 'bg-blurple text-white'
                      : 'text-text-primary hover:bg-surface-hover'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {showResetToast && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 rounded-lg border border-border-subtle bg-surface px-4 py-3 text-sm text-text-primary shadow-xl"
        >
          Dashboard reset to default
        </div>
      )}
    </div>
  )
}