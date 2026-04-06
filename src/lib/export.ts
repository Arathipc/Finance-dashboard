import type { Transaction } from "../types";

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function transactionsToCsv(transactions: Transaction[]): string {
  const header = ["date", "amount", "category", "type", "note"];
  const rows = transactions.map((t) =>
    [t.date, String(t.amount), t.category, t.type, `"${t.note.replace(/"/g, '""')}"`].join(
      ","
    )
  );
  return [header.join(","), ...rows].join("\r\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
