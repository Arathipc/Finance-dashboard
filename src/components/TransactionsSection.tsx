import { useMemo, useState } from "react";
import { allCategories } from "../data/mockData";
import { formatCurrency, formatDisplayDate } from "../lib/format";
import type {
  SortField,
  Transaction,
  TransactionFilters,
  UserRole,
} from "../types";
import { TransactionModal } from "./TransactionModal";

interface TransactionsSectionProps {
  transactions: Transaction[];
  filtered: Transaction[];
  filters: TransactionFilters;
  onFiltersChange: (partial: Partial<TransactionFilters>) => void;
  onResetFilters: () => void;
  role: UserRole;
  onAdd: (payload: Omit<Transaction, "id">) => void;
  onEdit: (id: string, patch: Partial<Transaction>) => void;
}

export function TransactionsSection({
  transactions,
  filtered,
  filters,
  onFiltersChange,
  onResetFilters,
  role,
  onAdd,
  onEdit,
}: TransactionsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editing, setEditing] = useState<Transaction | null>(null);

  const categoryOptions = useMemo(() => {
    const set = new Set<string>([...allCategories]);
    for (const t of transactions) set.add(t.category);
    return ["all", ...[...set].sort()];
  }, [transactions]);

  const isAdmin = role === "admin";

  const openAdd = () => {
    setModalMode("add");
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (t: Transaction) => {
    if (!isAdmin) return;
    setModalMode("edit");
    setEditing(t);
    setModalOpen(true);
  };

  const toggleSort = (field: SortField) => {
    if (filters.sortField === field) {
      onFiltersChange({
        sortDirection: filters.sortDirection === "asc" ? "desc" : "asc",
      });
    } else {
      onFiltersChange({ sortField: field, sortDirection: "desc" });
    }
  };

  const sortIndicator = (field: SortField) => {
    if (filters.sortField !== field) return "↕";
    return filters.sortDirection === "asc" ? "↑" : "↓";
  };

  return (
    <>
      <section className="rounded-2xl border border-stone-200/80 bg-surface-elevated p-5 shadow-sm dark:border-slate-700/80">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Transactions</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Filter, sort, and search.{" "}
              {isAdmin
                ? "As admin you can add or edit rows."
                : "Viewer role hides edit actions."}
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={openAdd}
              className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow transition hover:opacity-95"
            >
              + Add transaction
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
          <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
            Search
            <input
              type="search"
              placeholder="Category, note, amount…"
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
              className="w-full min-w-[200px] rounded-lg border border-stone-200 px-3 py-2 text-sm text-ink dark:border-slate-600 dark:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
            Type
            <select
              value={filters.typeFilter}
              onChange={(e) =>
                onFiltersChange({
                  typeFilter: e.target.value as TransactionFilters["typeFilter"],
                })
              }
              className="rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-ink-muted">
            Category
            <select
              value={filters.category}
              onChange={(e) => onFiltersChange({ category: e.target.value })}
              className="rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
            >
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All categories" : c}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-ink-muted hover:bg-stone-50 dark:border-slate-600 dark:hover:bg-slate-800"
          >
            Reset filters
          </button>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-stone-100 dark:border-slate-700">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/80 dark:border-slate-700 dark:bg-slate-800/80">
                <th className="px-4 py-3 font-semibold text-ink-muted">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:text-accent"
                    onClick={() => toggleSort("date")}
                  >
                    Date {sortIndicator("date")}
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold text-ink-muted">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:text-accent"
                    onClick={() => toggleSort("category")}
                  >
                    Category {sortIndicator("category")}
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold text-ink-muted">Type</th>
                <th className="px-4 py-3 text-right font-semibold text-ink-muted">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:text-accent"
                    onClick={() => toggleSort("amount")}
                  >
                    Amount {sortIndicator("amount")}
                  </button>
                </th>
                {isAdmin && (
                  <th className="px-4 py-3 font-semibold text-ink-muted">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 5 : 4}
                    className="px-4 py-16 text-center text-ink-muted"
                  >
                    <p className="font-medium text-ink">No transactions yet</p>
                    <p className="mt-1 text-sm">
                      {isAdmin
                        ? "Use “Add transaction” to seed your ledger."
                        : "Switch to Admin to add data, or restore demo data from the footer."}
                    </p>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 5 : 4}
                    className="px-4 py-14 text-center text-ink-muted"
                  >
                    No rows match your filters.{" "}
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="font-medium text-accent underline-offset-2 hover:underline"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b border-stone-50 transition hover:bg-stone-50/80 dark:border-slate-800 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3 font-mono text-ink-muted">
                      {formatDisplayDate(t.date)}
                    </td>
                    <td className="px-4 py-3 text-ink">{t.category}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          t.type === "income"
                            ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-income"
                            : "rounded-full bg-rose-500/15 px-2 py-0.5 text-xs font-medium text-expense"
                        }
                      >
                        {t.type}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono font-medium ${
                        t.type === "income" ? "text-income" : "text-expense"
                      }`}
                    >
                      {t.type === "income" ? "+" : "−"}
                      {formatCurrency(t.amount)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => openEdit(t)}
                          className="text-sm font-medium text-accent hover:underline"
                        >
                          Edit
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <TransactionModal
        open={modalOpen}
        mode={modalMode}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSubmit={(payload) => {
          if (modalMode === "add") onAdd(payload);
          else if (editing)
            onEdit(editing.id, {
              ...payload,
            });
        }}
      />
    </>
  );
}
