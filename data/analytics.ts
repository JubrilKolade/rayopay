import type { ExpenseSlice, Referral, SpendingPoint } from "@/types";

export const SPENDING_DATA: SpendingPoint[] = [
  { month: "Feb", spending: 42000, funding: 60000 },
  { month: "Mar", spending: 58000, funding: 70000 },
  { month: "Apr", spending: 47500, funding: 55000 },
  { month: "May", spending: 63000, funding: 80000 },
  { month: "Jun", spending: 51000, funding: 65000 },
  { month: "Jul", spending: 69100, funding: 90000 },
];

export const EXPENSE_BREAKDOWN: ExpenseSlice[] = [
  { name: "Airtime", value: 12000, color: "#2A9D8F" },
  { name: "Data", value: 21000, color: "#F4B400" },
  { name: "Electricity", value: 18500, color: "#0D1B2A" },
  { name: "Cable TV", value: 12500, color: "#E9D8B6" },
  { name: "Betting", value: 5100, color: "#6366F1" },
];

export const REFERRALS: Referral[] = [
  { id: "r1", name: "Chidi Johnson", date: "2026-07-15", status: "active", earned: 500 },
  { id: "r2", name: "Ngozi Eze", date: "2026-07-10", status: "active", earned: 500 },
  { id: "r3", name: "Tunde Bakare", date: "2026-07-02", status: "joined", earned: 250 },
  { id: "r4", name: "Fatima Sani", date: "2026-06-28", status: "active", earned: 500 },
  { id: "r5", name: "Emeka Obi", date: "2026-06-20", status: "pending", earned: 0 },
];
