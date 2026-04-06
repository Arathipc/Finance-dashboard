import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CategorySlice, TrendPoint } from "../hooks/useDashboardData";
import { formatCurrency } from "../lib/format";

interface ChartsSectionProps {
  trend: TrendPoint[];
  spendingByCategory: CategorySlice[];
  hasTransactions: boolean;
}

export function ChartsSection({
  trend,
  spendingByCategory,
  hasTransactions,
}: ChartsSectionProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-stone-200/80 bg-surface-elevated p-5 shadow-sm dark:border-slate-700/80">
        <h2 className="text-lg font-semibold text-ink">Balance trend</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Running balance after each transaction day (mock timeline).
        </p>
        {!hasTransactions || trend.length === 0 ? (
          <EmptyChart message="No data to plot yet." />
        ) : (
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-stone-200 dark:stroke-slate-600"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) =>
                    new Date(v + "T12:00:00").toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                  stroke="currentColor"
                  className="text-ink-faint"
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => formatCurrency(Number(v))}
                  width={72}
                  stroke="currentColor"
                  className="text-ink-faint"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e7e5e4",
                  }}
                  labelFormatter={(v) =>
                    new Date(String(v) + "T12:00:00").toLocaleDateString(
                      "en-IN"
                    )
                  }
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    "Balance",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fill="url(#balFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-surface-elevated p-5 shadow-sm dark:border-slate-700/80">
        <h2 className="text-lg font-semibold text-ink">Spending by category</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Expense totals grouped by category.
        </p>
        {spendingByCategory.length === 0 ? (
          <EmptyChart message="No expense rows yet — add expenses as admin or reset demo data." />
        ) : (
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={2}
                >
                  {spendingByCategory.map((entry, i) => (
                    <Cell key={entry.name + i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="mt-6 flex h-64 items-center justify-center rounded-xl border border-dashed border-stone-300 bg-stone-50/80 text-center text-sm text-ink-muted dark:border-slate-600 dark:bg-slate-800/50">
      {message}
    </div>
  );
}
