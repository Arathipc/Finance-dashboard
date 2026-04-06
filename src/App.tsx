import { useEffect } from "react";
import { ChartsSection } from "./components/ChartsSection";
import { Header } from "./components/Header";
import { InsightsPanel } from "./components/InsightsPanel";
import { SummaryCards } from "./components/SummaryCards";
import { TransactionsSection } from "./components/TransactionsSection";
import { useDashboardData } from "./hooks/useDashboardData";
import { downloadCsv, downloadJson, transactionsToCsv } from "./lib/export";
import { useFinanceStore } from "./store/useFinanceStore";

export default function App() {
  const transactions = useFinanceStore((s) => s.transactions);
  const role = useFinanceStore((s) => s.role);
  const filters = useFinanceStore((s) => s.filters);
  const theme = useFinanceStore((s) => s.theme);

  const setRole = useFinanceStore((s) => s.setRole);
  const setFilters = useFinanceStore((s) => s.setFilters);
  const resetFilters = useFinanceStore((s) => s.resetFilters);
  const toggleTheme = useFinanceStore((s) => s.toggleTheme);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const resetDemoData = useFinanceStore((s) => s.resetDemoData);

  const {
    summary,
    trend,
    spendingByCategory,
    insights,
    filteredTransactions,
  } = useDashboardData(transactions, filters);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const exportJson = () => {
    downloadJson(
      `transactions-${new Date().toISOString().slice(0, 10)}.json`,
      transactions
    );
  };

  const exportCsv = () => {
    downloadCsv(
      `transactions-${new Date().toISOString().slice(0, 10)}.csv`,
      transactionsToCsv(transactions)
    );
  };

  return (
    <div className="min-h-screen bg-surface pb-16">
      <Header
        role={role}
        onRoleChange={setRole}
        theme={theme}
        onToggleTheme={toggleTheme}
        onExportJson={exportJson}
        onExportCsv={exportCsv}
      />
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        <SummaryCards
          totalBalance={summary.totalBalance}
          income={summary.income}
          expenses={summary.expenses}
        />
        <ChartsSection
          trend={trend}
          spendingByCategory={spendingByCategory}
          hasTransactions={transactions.length > 0}
        />
        <InsightsPanel
          topCategory={insights.topCategory}
          thisMonthExpenses={insights.thisMonthExpenses}
          lastMonthExpenses={insights.lastMonthExpenses}
          pctChangeMonthOverMonth={insights.pctChangeMonthOverMonth}
          savingsRate={insights.savingsRate}
          observation={insights.observation}
        />
        <TransactionsSection
          transactions={transactions}
          filtered={filteredTransactions}
          filters={filters}
          onFiltersChange={setFilters}
          onResetFilters={resetFilters}
          role={role}
          onAdd={addTransaction}
          onEdit={updateTransaction}
        />
      </main>
      <footer className="border-t border-stone-200/80 bg-surface-elevated py-6 text-center text-xs text-ink-muted dark:border-slate-700/80">
        <p>
          Demo finance dashboard — mock data &amp; simulated roles.{" "}
          <button
            type="button"
            onClick={resetDemoData}
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            Reset demo data
          </button>
        </p>
      </footer>
    </div>
  );
}
