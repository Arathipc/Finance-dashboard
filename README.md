# Finance Dashboard

A small, interactive **finance dashboard** built for a frontend evaluation: summary metrics, trend and category charts, a filterable transaction ledger, simple **role-based UI** (viewer vs admin), an **insights** panel, and **Zustand** state with optional **localStorage** persistence.

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** for layout and theming
- **Recharts** for the balance trend (area) and spending breakdown (donut)
- **Zustand** (`persist`) for transactions, role, and theme
- **date-fns** for month boundaries and insight math

## Getting started

```bash
cd finance-dashboard
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # production bundle
npm run preview # serve the build locally
```

## Features (assignment mapping)

| Requirement | Implementation |
|-------------|----------------|
| Dashboard overview | Cards: **Total balance**, **Income**, **Expenses** |
| Time-based chart | **Area chart**: running balance over transaction dates |
| Category chart | **Pie chart**: expenses by category |
| Transactions | Table: **date**, **category**, **type**, **amount**; **search**, **type/category filters**, **sort** (date / category / amount) |
| Role-based UI | **Viewer**: read-only (no add/edit). **Admin**: add + edit via modal. Switch in header. |
| Insights | Top spending category, **month-over-month** expense comparison, savings rate vs income, short observation |
| State | **Zustand** store: `transactions`, `filters`, `role`, `theme`; **persist** keeps ledger + role + theme in `localStorage` |
| UX | Responsive layout, empty states for no data / no filter matches, dark mode toggle |

### Optional extras included

- **Dark mode** (class on `document.documentElement`, persisted)
- **Export** current transactions as **CSV** or **JSON**
- **Reset demo data** in the footer (reloads seed transactions and clears filters in memory; persisted storage can still override until reset clears it — use reset then refresh if needed, or clear site data)

## Project structure

```
src/
  components/     UI sections (header, cards, charts, table, modal, insights)
  data/mockData.ts  Seed transactions (deterministic fake data)
  hooks/useDashboardData.ts  Derived metrics, filtering, sorting, insights
  lib/            Formatting and export helpers
  store/          Zustand finance store + persistence
  types.ts        Shared TypeScript types
```

## Design notes

- Layout is **mobile-first**: filters wrap, table scrolls horizontally on small screens.
- Charts degrade to a **dashed empty state** when there is nothing to plot.
- **Admin** flows use a modal with validation (positive amounts only); **viewer** sees the same data without mutation affordances.

## Assumptions

- Currency is **INR** (Indian Rupees, `en-IN` formatting) for display only; all figures are mock.
- “Roles” are **frontend-only** toggles for demonstration — no auth or API.
