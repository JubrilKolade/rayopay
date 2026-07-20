"use client";

import * as React from "react";
import { Zap } from "lucide-react";
import { ServiceLayout } from "./service-layout";
import { ServiceAside } from "./service-aside";
import { ProviderPicker } from "@/components/dashboard/provider-picker";
import { AmountPresets } from "@/components/dashboard/amount-presets";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { ApiProduct, WalletBalance } from "@/lib/api";

const PRESETS = [1000, 2000, 3000, 5000, 10000, 20000];

export function ElectricityForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const elecProducts = (products ?? []).filter((p) => p.category === "ELECTRICITY" && p.is_active);

  const providers = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of elecProducts) {
      if (!map.has(p.provider)) {
        map.set(p.provider, {
          id: p.provider,
          name: p.provider,
          color: "bg-teal",
          short: p.provider.slice(0, 3),
        });
      }
    }
    return Array.from(map.values());
  }, [elecProducts]);

  const [provider, setProvider] = React.useState("");
  const [meterType, setMeterType] = React.useState("prepaid");
  const [meter, setMeter] = React.useState("");
  const [amount, setAmount] = React.useState<number | null>(null);
  const [custom, setCustom] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const effectiveAmount = custom ? Number(custom) : amount ?? 0;
  const validMeter = /^\d{10,13}$/.test(meter);
  const matchedProduct = elecProducts.find(
    (p) => p.provider === provider && Number(p.selling_price) === effectiveAmount
  );
  const canPay = validMeter && effectiveAmount >= 500 && !!matchedProduct;

  if (loading) {
    return (
      <ServiceLayout title="Pay Electricity" description="Buy prepaid units or settle postpaid bills."         aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}>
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
      title="Pay Electricity"
      description="Buy prepaid units or settle postpaid bills."
      aside={
        <ServiceAside
          tips={[
            "Minimum purchase is ₦500.",
            "Prepaid tokens are sent to your phone and email.",
            "Confirm your meter number to avoid failed delivery.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Distribution company</Label>
          <ProviderPicker providers={providers} value={provider} onChange={setProvider} columns={5} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Meter type</Label>
            <Select value={meterType} onValueChange={setMeterType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prepaid">Prepaid</SelectItem>
                <SelectItem value="postpaid">Postpaid</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="meter">Meter number</Label>
            <Input
              id="meter"
              inputMode="numeric"
              placeholder="1234567890"
              value={meter}
              onChange={(e) => setMeter(e.target.value.replace(/\D/g, "").slice(0, 13))}
            />
          </div>
        </div>
        {meter && !validMeter && (
          <p className="-mt-3 text-xs text-destructive">Enter a valid meter number.</p>
        )}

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
            min={500}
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
          <Zap className="h-4 w-4" />
          {canPay ? `Pay ${formatNaira(effectiveAmount)}` : "Pay electricity"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${provider} Electricity`}
        amount={effectiveAmount}
        summary={[
          { label: "Provider", value: provider },
          { label: "Meter type", value: meterType === "prepaid" ? "Prepaid" : "Postpaid" },
          { label: "Meter number", value: meter },
        ]}
      />
    </ServiceLayout>
  );
}
