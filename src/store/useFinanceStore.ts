import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { initialMockTransactions } from "../data/mockData";
import type {
  Transaction,
  TransactionFilters,
  UserRole,
} from "../types";

const defaultFilters: TransactionFilters = {
  typeFilter: "all",
  category: "all",
  search: "",
  sortField: "date",
  sortDirection: "desc",
};

interface FinanceState {
  transactions: Transaction[];
  role: UserRole;
  filters: TransactionFilters;
  theme: "light" | "dark";

  setRole: (role: UserRole) => void;
  setFilters: (partial: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  toggleTheme: () => void;

  addTransaction: (tx: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  resetDemoData: () => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: initialMockTransactions,
      role: "viewer",
      filters: defaultFilters,
      theme: "light",

      setRole: (role) => set({ role }),
      setFilters: (partial) =>
        set((s) => ({ filters: { ...s.filters, ...partial } })),
      resetFilters: () => set({ filters: defaultFilters }),
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            {
              ...tx,
              id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...patch, id: t.id } : t
          ),
        })),

      resetDemoData: () =>
        set({
          transactions: initialMockTransactions,
          filters: defaultFilters,
        }),
    }),
    {
      name: "finance-dashboard",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme,
      }),
    }
  )
);
