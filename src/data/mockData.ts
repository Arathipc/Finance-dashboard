import { addDays, formatISO, startOfMonth, subMonths } from "date-fns";
import type { Transaction } from "../types";

const categories = {
  expense: ["Food", "Transport", "Bills", "Shopping", "Entertainment", "Health"],
  income: ["Salary", "Freelance", "Investments", "Other"],
} as const;

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function buildMockTransactions(): Transaction[] {
  const rnd = seededRandom(42);
  const list: Transaction[] = [];
  const start = startOfMonth(subMonths(new Date(), 3));

  for (let i = 0; i < 52; i++) {
    const isIncome = rnd() > 0.72;
    const type = isIncome ? "income" : "expense";
    const catPool = isIncome ? categories.income : categories.expense;
    const category = catPool[Math.floor(rnd() * catPool.length)];
    const dayOffset = Math.floor(rnd() * 100);
    const date = addDays(start, dayOffset);
    // Rupee-scale mock amounts (typical salary vs daily spend)
    const base = isIncome
      ? 18_000 + rnd() * 182_000
      : 120 + rnd() * 24_880;
    const amount = Math.round(base);

    list.push({
      id: `tx-${i}-${Math.round(rnd() * 1e6)}`,
      date: formatISO(date, { representation: "date" }),
      amount,
      category,
      type,
      note: isIncome ? "Recurring or one-off credit" : "Purchase or subscription",
    });
  }

  return list.sort((a, b) => b.date.localeCompare(a.date));
}

export const initialMockTransactions: Transaction[] = buildMockTransactions();

export const allCategories = [
  ...categories.expense,
  ...categories.income,
].sort();
