import { endOfMonth, formatISO, startOfMonth, subMonths } from "date-fns";
import { useMemo } from "react";
import type { Transaction, TransactionFilters } from "../types";

export interface TrendPoint {
  date: string;
  balance: number;
  label: string;
}

export interface CategorySlice {
  name: string;
  value: number;
  fill: string;
}

const CHART_COLORS = [
  "#0d9488",
  "#6366f1",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
  "#14b8a6",
  "#ef4444",
  "#84cc16",
];

export function applyFilters(
  txs: Transaction[],
  f: TransactionFilters
): Transaction[] {
  let out = txs;

  if (f.typeFilter !== "all") {
    out = out.filter((t) => t.type === f.typeFilter);
  }
  if (f.category !== "all") {
    out = out.filter((t) => t.category === f.category);
  }
  const q = f.search.trim().toLowerCase();
  if (q) {
    out = out.filter(
      (t) =>
        t.category.toLowerCase().includes(q) ||
        t.note.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
    );
  }

  const dir = f.sortDirection === "asc" ? 1 : -1;
  return [...out].sort((a, b) => {
    if (f.sortField === "date") {
      return a.date === b.date ? 0 : a.date < b.date ? -dir : dir;
    }
    if (f.sortField === "amount") {
      return (a.amount - b.amount) * dir;
    }
    return a.category.localeCompare(b.category) * dir;
  });
}

export function useDashboardData(
  transactions: Transaction[],
  filters: TransactionFilters
) {
  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return {
      totalBalance: income - expenses,
      income,
      expenses,
    };
  }, [transactions]);

  const trend = useMemo((): TrendPoint[] => {
    const sorted = [...transactions].sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    let running = 0;
    const byDate = new Map<string, number>();
    for (const t of sorted) {
      running += t.type === "income" ? t.amount : -t.amount;
      byDate.set(t.date, running);
    }
    const dates = [...byDate.keys()].sort();
    return dates.map((date, i) => ({
      date,
      balance: byDate.get(date)!,
      label:
        i % Math.max(1, Math.ceil(dates.length / 8)) === 0
          ? new Date(date + "T12:00:00").toLocaleDateString("en-IN", {
              month: "short",
              day: "numeric",
            })
          : "",
    }));
  }, [transactions]);

  const spendingByCategory = useMemo((): CategorySlice[] => {
    const map = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    }
    const entries = [...map.entries()].sort((a, b) => b[1] - a[1]);
    return entries.map(([name, value], i) => ({
      name,
      value,
      fill: CHART_COLORS[i % CHART_COLORS.length],
    }));
  }, [transactions]);

  const insights = useMemo(() => {
    const now = new Date();
    const thisStart = startOfMonth(now);
    const thisEnd = endOfMonth(now);
    const lastStart = startOfMonth(subMonths(now, 1));
    const lastEnd = endOfMonth(subMonths(now, 1));

    const thisFrom = formatISO(thisStart, { representation: "date" });
    const thisTo = formatISO(thisEnd, { representation: "date" });
    const lastFrom = formatISO(lastStart, { representation: "date" });
    const lastTo = formatISO(lastEnd, { representation: "date" });

    const thisMonthTx = transactions.filter(
      (t) => t.date >= thisFrom && t.date <= thisTo
    );
    const lastMonthTx = transactions.filter(
      (t) => t.date >= lastFrom && t.date <= lastTo
    );

    const sumExp = (arr: Transaction[]) =>
      arr.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const thisExp = sumExp(thisMonthTx);
    const lastExp = sumExp(lastMonthTx);
    const pctChange =
      lastExp === 0 ? (thisExp > 0 ? 100 : 0) : ((thisExp - lastExp) / lastExp) * 100;

    let topCategory = { name: "—", amount: 0 };
    if (spendingByCategory.length) {
      topCategory = {
        name: spendingByCategory[0].name,
        amount: spendingByCategory[0].value,
      };
    }

    const incomeThis = thisMonthTx
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const savingsRate =
      incomeThis > 0
        ? Math.round(((incomeThis - thisExp) / incomeThis) * 100)
        : null;

    let observation = "";
    if (transactions.length === 0) {
      observation = "Add transactions to unlock personalized insights.";
    } else if (pctChange > 15) {
      observation = `Spending is up ${Math.round(pctChange)}% vs last month — worth a quick budget check.`;
    } else if (pctChange < -10) {
      observation = `You're spending about ${Math.abs(Math.round(pctChange))}% less than last month.`;
    } else {
      observation = "Spending is fairly stable month over month.";
    }

    return {
      topCategory,
      thisMonthExpenses: thisExp,
      lastMonthExpenses: lastExp,
      pctChangeMonthOverMonth: pctChange,
      savingsRate,
      observation,
    };
  }, [transactions, spendingByCategory]);

  const filteredTransactions = useMemo(
    () => applyFilters(transactions, filters),
    [transactions, filters]
  );

  return {
    summary,
    trend,
    spendingByCategory,
    insights,
    filteredTransactions,
  };
}
