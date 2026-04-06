import { useEffect, useState } from "react";
import { allCategories } from "../data/mockData";
import type { Transaction, TransactionType } from "../types";

export interface TransactionModalProps {
  open: boolean;
  mode: "add" | "edit";
  initial?: Transaction | null;
  onClose: () => void;
  onSubmit: (payload: Omit<Transaction, "id">) => void;
}

function freshAddForm() {
  return {
    date: new Date().toISOString().slice(0, 10),
    amount: "",
    category: "Food",
    type: "expense" as TransactionType,
    note: "",
  };
}

export function TransactionModal({
  open,
  mode,
  initial,
  onClose,
  onSubmit,
}: TransactionModalProps) {
  const [form, setForm] = useState(freshAddForm);

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && initial) {
      setForm({
        date: initial.date,
        amount: String(initial.amount),
        category: initial.category,
        type: initial.type,
        note: initial.note,
      });
    } else {
      setForm(freshAddForm());
    }
  }, [open, mode, initial]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number.parseFloat(form.amount);
    if (!Number.isFinite(amt) || amt <= 0) return;
    onSubmit({
      date: form.date,
      amount: amt,
      category: form.category,
      type: form.type,
      note: form.note.trim() || "—",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-stone-200 bg-surface-elevated p-6 shadow-xl dark:border-slate-600"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="tx-modal-title" className="text-lg font-semibold text-ink">
          {mode === "add" ? "Add transaction" : "Edit transaction"}
        </h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-muted">Date</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted">Amount</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-ink-muted">Type</label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    type: e.target.value as TransactionType,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
              >
                {allCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted">Note</label>
            <input
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
              placeholder="Short description"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-ink-muted hover:bg-stone-100 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-95"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
