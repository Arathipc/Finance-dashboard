import type { UserRole } from "../types";

interface HeaderProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onExportJson: () => void;
  onExportCsv: () => void;
}

export function Header({
  role,
  onRoleChange,
  theme,
  onToggleTheme,
  onExportJson,
  onExportCsv,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-surface-elevated/90 backdrop-blur-md dark:border-slate-700/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Overview
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Finance dashboard
          </h1>
          <p className="mt-1 max-w-xl text-sm text-ink-muted">
            Track balance, spending, and activity — demo roles simulate view vs
            edit access.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-ink-muted">
            <span className="whitespace-nowrap">Role</span>
            <select
              value={role}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-ink shadow-sm outline-none transition focus:ring-2 focus:ring-accent/40 dark:border-slate-600 dark:bg-slate-800 dark:text-ink"
            >
              <option value="viewer">Viewer (read-only)</option>
              <option value="admin">Admin (edit)</option>
            </select>
          </label>
          <div className="flex rounded-lg border border-stone-200 bg-white p-0.5 shadow-sm dark:border-slate-600 dark:bg-slate-800">
            <button
              type="button"
              onClick={onExportCsv}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-ink-muted transition hover:bg-stone-100 hover:text-ink dark:hover:bg-slate-700"
              title="Export transactions as CSV"
            >
              CSV
            </button>
            <button
              type="button"
              onClick={onExportJson}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-ink-muted transition hover:bg-stone-100 hover:text-ink dark:hover:bg-slate-700"
              title="Export transactions as JSON"
            >
              JSON
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-lg shadow-sm transition hover:border-accent/40 dark:border-slate-600 dark:bg-slate-800"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
