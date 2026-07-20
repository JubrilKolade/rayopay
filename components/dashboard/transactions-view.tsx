"use client";

import * as React from "react";
import { Search, Inbox } from "lucide-react";
import type { Transaction, TransactionStatus, TransactionType } from "@/types";
import type { ApiTransaction } from "@/lib/api";
import { PageHeader } from "@/components/dashboard/page-header";
import { TransactionItem } from "@/components/cards/transaction-item";
import { TransactionDetailDialog } from "./transaction-detail-dialog";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFetch } from "@/hooks/use-api";

function mapApiTransaction(tx: ApiTransaction): Transaction {
  const typeMap: Record<string, Transaction["type"]> = {
    AIRTIME: "airtime",
    DATA: "data",
    ELECTRICITY: "electricity",
    CABLE: "cable",
    BROADBAND: "data",
    EDUCATION: "education",
    DEPOSIT: "wallet-funding",
  };
  const statusMap: Record<string, Transaction["status"]> = {
    SUCCESS: "success",
    PENDING: "pending",
    FAILED: "failed",
  };
  return {
    id: String(tx.id),
    reference: tx.provider_reference || `TXN-${tx.id}`,
    type: typeMap[tx.transaction_type] || "airtime",
    title: tx.product_name,
    description: tx.target,
    amount: Number(tx.amount),
    direction: tx.transaction_type === "DEPOSIT" ? "in" : "out",
    status: statusMap[tx.status] || "pending",
    date: tx.created_at,
  };
}

const TYPE_OPTIONS: { value: TransactionType | "all"; label: string }[] = [
  { value: "all", label: "All types" },
  { value: "airtime", label: "Airtime" },
  { value: "data", label: "Data" },
  { value: "electricity", label: "Electricity" },
  { value: "cable", label: "Cable TV" },
  { value: "betting", label: "Betting" },
  { value: "education", label: "Education" },
  { value: "wallet-funding", label: "Wallet funding" },
  { value: "withdrawal", label: "Withdrawal" },
  { value: "referral", label: "Referral" },
];

const STATUS_OPTIONS: { value: TransactionStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "success", label: "Successful" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
];

export function TransactionsView() {
  const [query, setQuery] = React.useState("");
  const [type, setType] = React.useState<TransactionType | "all">("all");
  const [status, setStatus] = React.useState<TransactionStatus | "all">("all");
  const [selected, setSelected] = React.useState<Transaction | null>(null);
  const { data: apiTxns, loading } = useFetch<ApiTransaction[]>("/api/v1/transactions/");

  const allTxns = (apiTxns ?? []).map(mapApiTransaction);

  const filtered = allTxns.filter((tx) => {
    if (type !== "all" && tx.type !== type) return false;
    if (status !== "all" && tx.status !== status) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.description.toLowerCase().includes(q) ||
        tx.reference.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description="Search and review all your account activity." />

      <Card className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or reference"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={type} onValueChange={(v) => setType(v as TransactionType | "all")}>
            <SelectTrigger className="sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TYPE_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={(v) => setStatus(v as TransactionStatus | "all")}>
            <SelectTrigger className="sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 divide-y divide-border">
          {loading ? (
            <div className="space-y-4 py-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((tx) => (
              <TransactionItem key={tx.id} tx={tx} onClick={setSelected} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Inbox className="h-10 w-10 text-muted-foreground" />
              <p className="mt-3 font-medium text-foreground">No transactions found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </Card>

      <TransactionDetailDialog tx={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}
