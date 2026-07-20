"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import type { Transaction } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/cards/transaction-item";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatNaira } from "@/lib/utils";

export function TransactionDetailDialog({
  tx,
  onOpenChange,
}: {
  tx: Transaction | null;
  onOpenChange: (open: boolean) => void;
}) {
  const isCredit = tx?.direction === "in";

  const copyRef = () => {
    if (!tx) return;
    navigator.clipboard.writeText(tx.reference);
    toast.success("Reference copied");
  };

  return (
    <Dialog open={!!tx} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {tx && (
          <>
            <DialogHeader>
              <DialogTitle>Transaction details</DialogTitle>
            </DialogHeader>

            <div className="text-center">
              <p className={`text-3xl font-bold ${isCredit ? "text-success" : "text-foreground"}`}>
                {isCredit ? "+" : "-"}
                {formatNaira(tx.amount)}
              </p>
              <div className="mt-2 flex justify-center">
                <StatusBadge status={tx.status} />
              </div>
            </div>

            <dl className="divide-y divide-border rounded-xl border border-border">
              {[
                { label: "Description", value: tx.title },
                { label: "Details", value: tx.description },
                tx.provider ? { label: "Provider", value: tx.provider } : null,
                tx.recipient ? { label: "Recipient", value: tx.recipient } : null,
                { label: "Date", value: formatDateTime(tx.date) },
              ]
                .filter(Boolean)
                .map((row) => (
                  <div key={row!.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{row!.label}</dt>
                    <dd className="text-right font-medium text-foreground">{row!.value}</dd>
                  </div>
                ))}
              <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <dt className="text-muted-foreground">Reference</dt>
                <dd className="flex items-center gap-2 font-medium text-foreground">
                  {tx.reference}
                  <button onClick={copyRef} aria-label="Copy reference" className="text-teal">
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </dd>
              </div>
            </dl>

            <Button variant="outline" size="lg" className="w-full" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
