import { useDashboardStore } from './store/useDashboardStore'
import TopNavbar from './components/TopNavbar'
import DashboardHeader from './components/DashboardHeader'
import CategorySection from './components/CategorySection'
import AddWidgetDrawer from './components/AddWidgetDrawer'

export default function App() {
  const categories = useDashboardStore((state) => state.categories)
  const searchQuery = useDashboardStore((state) => state.searchQuery)

  const q = searchQuery.trim().toLowerCase()
  const hasAnyMatches =
    !q ||
    categories.some((cat) =>
      cat.widgets.some(
        (w) =>
          w.visible &&
          (w.name.toLowerCase().includes(q) ||
            (w.text && w.text.toLowerCase().includes(q)))
      )
    )

  return (
    <div className="min-h-screen bg-canvas text-text-primary flex flex-col">
      <TopNavbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 py-6 space-y-6">
        <DashboardHeader />

        {hasAnyMatches ? (
          <div className="space-y-8">
            {categories.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border-subtle rounded-xl p-12 text-center">
            <p className="text-sm text-text-secondary">
              No widgets match{' '}
              <span className="font-semibold text-text-primary">
                "{searchQuery}"
              </span>
              .
            </p>
          </div>
        )}
      </main>

      <AddWidgetDrawer />
    </div>
  )
}