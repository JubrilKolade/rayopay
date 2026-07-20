"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { formatNaira, generateRef } from "@/lib/utils";

export interface PaymentSummary {
  label: string;
  value: string;
}

type Stage = "review" | "processing" | "done";

export function PaymentDialog({
  open,
  onOpenChange,
  title,
  amount,
  summary,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  amount: number;
  summary: PaymentSummary[];
  onSuccess?: (reference: string) => void;
}) {
  const [stage, setStage] = React.useState<Stage>("review");
  const [pin, setPin] = React.useState("");
  const [reference, setReference] = React.useState("");

  // Reset to a clean state as the dialog closes, so the next open starts fresh.
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setStage("review");
      setPin("");
      setReference("");
    }
    onOpenChange(next);
  };

  const handleConfirm = async () => {
    if (pin.length !== 4) {
      toast.error("Enter your 4-digit transaction PIN");
      return;
    }
    setStage("processing");
    await new Promise((r) => setTimeout(r, 1400));
    const ref = generateRef();
    setReference(ref);
    setStage("done");
    onSuccess?.(ref);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {stage === "done" ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-foreground">Payment successful</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatNaira(amount)} · {title}
            </p>
            <div className="mt-5 rounded-xl bg-muted p-4 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reference</span>
                <span className="font-medium text-foreground">{reference}</span>
              </div>
              {summary.map((s) => (
                <div key={s.label} className="mt-2 flex justify-between">
                  <span className="text-muted-foreground">{s.label}</span>
                  <span className="font-medium text-foreground">{s.value}</span>
                </div>
              ))}
            </div>
            <Button
              variant="accent"
              size="lg"
              className="mt-6 w-full"
              onClick={() => handleOpenChange(false)}
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Confirm payment</DialogTitle>
              <DialogDescription>Review the details and enter your PIN to pay.</DialogDescription>
            </DialogHeader>

            <div className="rounded-xl bg-muted p-4 text-sm">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-lg font-bold text-foreground">{formatNaira(amount)}</span>
              </div>
              <div className="space-y-2 pt-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="font-medium text-foreground">{title}</span>
                </div>
                {summary.map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-medium text-foreground">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pin">Transaction PIN</Label>
              <Input
                id="pin"
                inputMode="numeric"
                maxLength={4}
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                className="text-center text-lg tracking-[0.5em]"
                disabled={stage === "processing"}
              />
              <p className="text-xs text-muted-foreground">Demo PIN: any 4 digits.</p>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleOpenChange(false)}
                disabled={stage === "processing"}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                variant="accent"
                size="lg"
                onClick={handleConfirm}
                loading={stage === "processing"}
                className="w-full sm:w-auto"
              >
                {stage === "processing" ? "Processing" : `Pay ${formatNaira(amount)}`}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
