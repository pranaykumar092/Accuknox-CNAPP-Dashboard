import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import initialData from '../data/dashboardData.json'

const cloneInitialCategories = () =>
  JSON.parse(JSON.stringify(initialData.categories))

export const useDashboardStore = create(
  persist(
    (set) => ({
      categories: cloneInitialCategories(),
      searchQuery: '',
      isDrawerOpen: false,
      activeDrawerTab: 'cspm',

      setSearchQuery: (query) => set({ searchQuery: query }),

      openDrawer: (tabId = 'cspm') =>
        set({ isDrawerOpen: true, activeDrawerTab: tabId }),

      closeDrawer: () => set({ isDrawerOpen: false }),

      setActiveDrawerTab: (tabId) => set({ activeDrawerTab: tabId }),

      addWidget: (categoryId, name, text) =>
        set((state) => ({
          categories: state.categories.map((cat) => {
            if (cat.id !== categoryId) return cat
            const newWidget = {
              id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              name: name.trim(),
              text: text.trim() || 'Custom widget metric summary.',
              type: 'custom',
              visible: true,
            }
            return { ...cat, widgets: [...cat.widgets, newWidget] }
          }),
        })),

      removeWidget: (categoryId, widgetId) =>
        set((state) => ({
          categories: state.categories.map((cat) => {
            if (cat.id !== categoryId) return cat
            return {
              ...cat,
              widgets: cat.widgets.map((w) =>
                w.id === widgetId ? { ...w, visible: false } : w
              ),
            }
          }),
        })),

      applyVisibilityChanges: (visibilityMap) =>
        set((state) => ({
          categories: state.categories.map((cat) => ({
            ...cat,
            widgets: cat.widgets.map((w) =>
              Object.prototype.hasOwnProperty.call(visibilityMap, w.id)
                ? { ...w, visible: visibilityMap[w.id] }
                : w
            ),
          })),
          isDrawerOpen: false,
        })),

      resetDashboard: () =>
        set({
          categories: cloneInitialCategories(),
          searchQuery: '',
          isDrawerOpen: false,
        }),
    }),
    {
      name: 'accuknox-cnapp-dashboard-v1',
      partialize: (state) => ({ categories: state.categories }),
    }
  )
)