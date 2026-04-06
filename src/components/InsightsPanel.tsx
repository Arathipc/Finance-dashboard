import { formatCurrency } from "../lib/format";

interface InsightsPanelProps {
  topCategory: { name: string; amount: number };
  thisMonthExpenses: number;
  lastMonthExpenses: number;
  pctChangeMonthOverMonth: number;
  savingsRate: number | null;
  observation: string;
}

export function InsightsPanel({
  topCategory,
  thisMonthExpenses,
  lastMonthExpenses,
  pctChangeMonthOverMonth,
  savingsRate,
  observation,
}: InsightsPanelProps) {
  const changeLabel =
    pctChangeMonthOverMonth === 0
      ? "flat vs last month"
      : pctChangeMonthOverMonth > 0
        ? `up ${Math.round(pctChangeMonthOverMonth)}% vs last month`
        : `down ${Math.abs(Math.round(pctChangeMonthOverMonth))}% vs last month`;

  const items = [
    {
      title: "Top spending category",
      body:
        topCategory.amount > 0
          ? `${topCategory.name} · ${formatCurrency(topCategory.amount)}`
          : "Not enough expense data.",
    },
    {
      title: "Month-over-month expenses",
      body: `${formatCurrency(thisMonthExpenses)} this month vs ${formatCurrency(lastMonthExpenses)} prior — ${changeLabel}.`,
    },
    {
      title: "Savings signal",
      body:
        savingsRate !== null
          ? `Approx. ${savingsRate}% of this month's income left after expenses.`
          : "No income recorded this month to compare.",
    },
    {
      title: "Observation",
      body: observation,
    },
  ];

  return (
    <section className="rounded-2xl border border-stone-200/80 bg-surface-elevated p-5 shadow-sm dark:border-slate-700/80">
      <h2 className="text-lg font-semibold text-ink">Insights</h2>
      <p className="mt-1 text-sm text-ink-muted">
        Lightweight signals derived from your mock ledger.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-stone-100 bg-stone-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/60"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              {item.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
