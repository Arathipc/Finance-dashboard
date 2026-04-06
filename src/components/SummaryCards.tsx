import { formatCurrency } from "../lib/format";

interface SummaryCardsProps {
  totalBalance: number;
  income: number;
  expenses: number;
}

export function SummaryCards({
  totalBalance,
  income,
  expenses,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "Total balance",
      value: totalBalance,
      hint: "Income minus expenses (all time)",
      accent: "text-ink",
      bg: "from-teal-500/10 to-transparent dark:from-teal-400/15",
    },
    {
      label: "Income",
      value: income,
      hint: "Sum of credited transactions",
      accent: "text-income",
      bg: "from-emerald-500/10 to-transparent dark:from-emerald-400/15",
    },
    {
      label: "Expenses",
      value: expenses,
      hint: "Sum of debited transactions",
      accent: "text-expense",
      bg: "from-rose-500/10 to-transparent dark:from-rose-400/15",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <article
          key={c.label}
          className="animate-fade-in relative overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-br bg-surface-elevated p-5 shadow-sm dark:border-slate-700/80"
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${c.bg}`}
            aria-hidden
          />
          <p className="relative text-sm font-medium text-ink-muted">
            {c.label}
          </p>
          <p
            className={`relative mt-2 font-mono text-2xl font-semibold tracking-tight ${c.accent}`}
          >
            {formatCurrency(c.value)}
          </p>
          <p className="relative mt-2 text-xs text-ink-faint">{c.hint}</p>
        </article>
      ))}
    </section>
  );
}
