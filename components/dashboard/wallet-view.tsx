"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Send, ArrowDownToLine, CreditCard, Building2, Landmark } from "lucide-react";
import { WalletCard } from "@/components/cards/wallet-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { AmountPresets } from "@/components/dashboard/amount-presets";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FUNDING_PRESETS } from "@/constants";
import { formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { ApiTransaction } from "@/lib/api";

type Action = "fund" | "send" | "withdraw";

export function WalletView() {
  const params = useSearchParams();
  const initial = (params.get("action") as Action) || "fund";

  const [tab, setTab] = React.useState<Action>(
    ["fund", "send", "withdraw"].includes(initial) ? initial : "fund"
  );
  const [amount, setAmount] = React.useState<number | null>(null);
  const [custom, setCustom] = React.useState("");
  const [recipient, setRecipient] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const { data: balanceData, loading: balanceLoading } = useFetch<{ balance: string }>("/api/v1/wallet/balance/");
  const { data: txData } = useFetch<ApiTransaction[]>("/api/v1/transactions/");

  const userBalance = balanceData ? Number(balanceData.balance) : 0;
  const txList = txData ?? [];
  const effectiveAmount = custom ? Number(custom) : amount ?? 0;

  const reset = () => {
    setAmount(null);
    setCustom("");
    setRecipient("");
  };

  const config: Record<Action, { title: string; cta: string; needsRecipient?: boolean; min: number }> = {
    fund: { title: "Fund Wallet", cta: "Fund wallet", min: 100 },
    send: { title: "Send Money", cta: "Send money", needsRecipient: true, min: 100 },
    withdraw: { title: "Withdraw to Bank", cta: "Withdraw", min: 500 },
  };

  const current = config[tab];
  const canSubmit =
    effectiveAmount >= current.min && (!current.needsRecipient || recipient.trim().length >= 6);

  const handleClose = (next: boolean) => {
    setOpen(next);
    if (!next) reset();
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Wallet" description="Fund your wallet, send money and withdraw to your bank." />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <WalletCard balance={userBalance} />
        <Card className="grid grid-cols-3 gap-4 p-5">
          {[
            { label: "This month in", value: "₦0", icon: Plus, color: "text-success" },
            { label: "This month out", value: "₦0", icon: Send, color: "text-destructive" },
            { label: "Balance", value: balanceLoading ? "—" : formatNaira(userBalance), icon: ArrowDownToLine, color: "text-teal" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className={`mx-auto h-5 w-5 ${s.color}`} />
              <p className="mt-2 text-base font-bold text-foreground sm:text-lg">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5 sm:p-6">
          <Tabs value={tab} onValueChange={(v) => { setTab(v as Action); reset(); }}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="fund">Fund</TabsTrigger>
              <TabsTrigger value="send">Send</TabsTrigger>
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
            </TabsList>

            <TabsContent value={tab} className="mt-5 space-y-5">
              {tab === "fund" && (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Card", icon: CreditCard },
                    { label: "Transfer", icon: Building2 },
                    { label: "USSD", icon: Landmark },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="flex flex-col items-center gap-2 rounded-xl border border-border p-3 text-xs font-medium text-foreground"
                    >
                      <m.icon className="h-5 w-5 text-teal" />
                      {m.label}
                    </div>
                  ))}
                </div>
              )}

              {current.needsRecipient && (
                <div className="space-y-1.5">
                  <Label htmlFor="recipient">Recipient (email or phone)</Label>
                  <Input
                    id="recipient"
                    placeholder="Rayopay username, email or phone"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                  />
                </div>
              )}

              {tab === "withdraw" && (
                <div className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
                  Withdrawing to <span className="font-medium text-foreground">GTBank •••• 4821</span>
                </div>
              )}

              <div className="space-y-2">
                <Label>Amount</Label>
                <AmountPresets
                  presets={FUNDING_PRESETS}
                  value={custom ? null : amount}
                  onSelect={(a) => {
                    setAmount(a);
                    setCustom("");
                  }}
                />
                <Input
                  type="number"
                  min={current.min}
                  placeholder="Or enter a custom amount"
                  value={custom}
                  onChange={(e) => {
                    setCustom(e.target.value);
                    setAmount(null);
                  }}
                />
              </div>

              <Button
                variant="accent"
                size="lg"
                className="w-full"
                disabled={!canSubmit}
                onClick={() => setOpen(true)}
              >
                {canSubmit ? `${current.cta} · ${formatNaira(effectiveAmount)}` : current.cta}
              </Button>
            </TabsContent>
          </Tabs>
        </Card>

        <Card className="p-5">
          <h2 className="mb-2 font-semibold text-foreground">Recent wallet activity</h2>
          <RecentTransactions limit={6} transactions={txList} />
        </Card>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={handleClose}
        title={current.title}
        amount={effectiveAmount}
        summary={
          current.needsRecipient
            ? [{ label: "Recipient", value: recipient }]
            : tab === "withdraw"
              ? [{ label: "Bank", value: "GTBank •••• 4821" }]
              : [{ label: "Method", value: "Card" }]
        }
      />
    </div>
  );
}
