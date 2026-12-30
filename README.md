# AccuKnox Frontend Engineer Trainee Assignment — Dynamic CNAPP Dashboard

A responsive security dashboard that renders and manages widgets from JSON-defined categories.

## Key Features

- Renders category sections and donut, bar, empty, and custom widgets from dashboard data.
- Add custom widgets and hide widgets from the dashboard.
- Add Widget drawer with category tabs, per-tab search, and draft visibility changes that apply on **Confirm**; **Cancel** closes without applying those changes.
- Global search across visible widget names and descriptions, with a **Cmd+K / Ctrl+K** shortcut.
- Interactive time-range selector with Last 2 days, Last 7 days, and Last 30 days options. The selection updates the displayed range; it is not currently connected to data filtering.
- Reset dashboard data to its defaults and show a brief confirmation toast.
- Persists dashboard categories, widget visibility, and added widgets in `localStorage` through Zustand.

## Tech Stack

Versions below are the exact version specifications in `package.json`.

**Dependencies**

| Package | Version |
| --- | --- |
| `lucide-react` | `^1.97.0` |
| `react` | `^19.3.1` |
| `react-dom` | `^19.3.1` |
| `recharts` | `^3.11.3` |
| `zustand` | `^5.1.1` |

**Development dependencies**

| Package | Version |
| --- | --- |
| `@eslint/js` | `^10.0.1` |
| `@tailwindcss/vite` | `^4.3.5` |
| `@types/react` | `^19.3.4` |
| `@types/react-dom` | `^19.3.0` |
| `@vitejs/devtools` | `^0.9.2` |
| `@vitejs/devtools-rolldown` | `^0.9.2` |
| `@vitejs/devtools-vite` | `^0.9.2` |
| `@vitejs/plugin-react` | `^6.3.1` |
| `eslint` | `^10.17.0` |
| `eslint-plugin-react-hooks` | `^7.1.1` |
| `eslint-plugin-react-refresh` | `^0.5.8` |
| `globals` | `^17.15.0` |
| `tailwindcss` | `^4.3.5` |
| `vite` | `^8.4.5` |

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── charts/
│   │   │   ├── DonutWidget.jsx
│   │   │   └── StackedBarWidget.jsx
│   │   ├── AddWidgetDrawer.jsx
│   │   ├── CategorySection.jsx
│   │   ├── DashboardHeader.jsx
│   │   ├── TopNavbar.jsx
│   │   └── WidgetCard.jsx
│   ├── data/
│   │   └── dashboardData.json
│   ├── store/
│   │   └── useDashboardStore.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started / Running Locally

Replace `<repository-url>` with the Git URL for this project:

```sh
git clone <repository-url>
cd accuknox-cnapp-dashboard
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

## Data Schema Overview

`src/data/dashboardData.json` defines a top-level `categories` array. Each category has an `id`, `tabLabel`, `title`, and `widgets` array. Widgets include an `id`, `name`, `text`, `type`, and `visible` flag. Chart widgets also provide `chartData` with a total, a total label, and colored value segments.

- `donut`: renders the segments as a donut chart with a center total and legend.
- `bar`: renders the segments as a stacked horizontal bar with a total and legend.
- `empty`: displays the widget text in an empty-state layout.
- `custom`: displays custom widget text; custom widgets are created by the dashboard and do not require chart data.

## Live Demo & Submission Notes

**Vercel deployment URL:** https://accuknox-cnapp-dashboard-gold.vercel.app/
