"use client";

import * as React from "react";
import { Smartphone } from "lucide-react";
import { AIRTIME_PRESETS } from "@/constants";
import { ServiceLayout } from "./service-layout";
import { ServiceAside } from "./service-aside";
import { ProviderPicker } from "@/components/dashboard/provider-picker";
import { AmountPresets } from "@/components/dashboard/amount-presets";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { ApiProduct, WalletBalance } from "@/lib/api";

export function AirtimeForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const airtimeProducts = (products ?? []).filter((p) => p.category === "AIRTIME" && p.is_active);

  const networks = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of airtimeProducts) {
      if (p.network && !map.has(p.network)) {
        const colors: Record<string, string> = { MTN: "bg-yellow", AIRTEL: "bg-red-500", GLO: "bg-green-600", "9MOBILE": "bg-green-800" };
        map.set(p.network, {
          id: p.network,
          name: p.network,
          color: colors[p.network] || "bg-gray-500",
          short: p.network.slice(0, 3),
        });
      }
    }
    return Array.from(map.values());
  }, [airtimeProducts]);

  const [network, setNetwork] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [amount, setAmount] = React.useState<number | null>(null);
  const [custom, setCustom] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const effectiveAmount = custom ? Number(custom) : amount ?? 0;
  const validPhone = /^0\d{10}$/.test(phone);

  const filteredProducts = airtimeProducts.filter((p) => p.network === network);
  const matchedProduct = filteredProducts.find((p) => Number(p.selling_price) === effectiveAmount) || null;

  const canPay = validPhone && effectiveAmount >= 50 && !!matchedProduct;
  const networkName = networks.find((n) => n.id === network)?.name ?? "";

  if (loading) {
    return (
      <ServiceLayout
        title="Buy Airtime"
        description="Top up any Nigerian number instantly."
        aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}
      >
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </ServiceLayout>
    );
  }

  return (
    <ServiceLayout
      title="Buy Airtime"
      description="Top up any Nigerian number instantly."
      aside={
        <ServiceAside
          tips={[
            "Minimum airtime purchase is ₦50.",
            "Airtime is delivered within seconds of payment.",
            "Double-check the number — airtime can't be reversed once delivered.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Select network</Label>
          <ProviderPicker providers={networks} value={network} onChange={setNetwork} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            inputMode="numeric"
            placeholder="08012345678"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
          />
          {phone && !validPhone && (
            <p className="text-xs text-destructive">Enter a valid 11-digit number.</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Amount</Label>
          <AmountPresets
            presets={AIRTIME_PRESETS}
            value={custom ? null : amount}
            onSelect={(a) => {
              setAmount(a);
              setCustom("");
            }}
          />
          <Input
            type="number"
            min={50}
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
          <Smartphone className="h-4 w-4" />
          {canPay ? `Buy ${formatNaira(effectiveAmount)} airtime` : "Buy airtime"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${networkName} Airtime`}
        amount={effectiveAmount}
        summary={[
          { label: "Network", value: networkName },
          { label: "Phone", value: phone },
        ]}
      />
    </ServiceLayout>
  );
}
