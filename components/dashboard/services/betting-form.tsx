"use client";

import * as React from "react";
import { Trophy } from "lucide-react";
import { BETTING_PLATFORMS } from "@/data/providers";
import { ServiceLayout } from "./service-layout";
import { ServiceAside } from "./service-aside";
import { ProviderPicker } from "@/components/dashboard/provider-picker";
import { AmountPresets } from "@/components/dashboard/amount-presets";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { WalletBalance } from "@/lib/api";

const PRESETS = [500, 1000, 2000, 5000, 10000, 20000];

export function BettingForm() {
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const [platform, setPlatform] = React.useState(BETTING_PLATFORMS[0].id);
  const [userId, setUserId] = React.useState("");
  const [amount, setAmount] = React.useState<number | null>(null);
  const [custom, setCustom] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const effectiveAmount = custom ? Number(custom) : amount ?? 0;
  const canPay = userId.trim().length >= 4 && effectiveAmount >= 100;
  const platformName = BETTING_PLATFORMS.find((p) => p.id === platform)?.name ?? "";

  return (
    <ServiceLayout
      title="Fund Betting Wallet"
      description="Top up your betting account instantly."
      aside={
        <ServiceAside
          tips={[
            "Minimum funding is ₦100.",
            "Funds reflect in your betting wallet within minutes.",
            "Use the exact user ID from your betting account.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Platform</Label>
          <ProviderPicker
            providers={BETTING_PLATFORMS}
            value={platform}
            onChange={setPlatform}
            columns={5}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="userId">Betting user ID</Label>
          <Input
            id="userId"
            placeholder="Your account ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Amount</Label>
          <AmountPresets
            presets={PRESETS}
            value={custom ? null : amount}
            onSelect={(a) => {
              setAmount(a);
              setCustom("");
            }}
          />
          <Input
            type="number"
            min={100}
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
          disabled={!canPay}
          onClick={() => setOpen(true)}
        >
          <Trophy className="h-4 w-4" />
          {canPay ? `Fund ${formatNaira(effectiveAmount)}` : "Fund wallet"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${platformName} Funding`}
        amount={effectiveAmount}
        summary={[
          { label: "Platform", value: platformName },
          { label: "User ID", value: userId },
        ]}
      />
    </ServiceLayout>
  );
}
