"use client";

import * as React from "react";
import { GraduationCap, Minus, Plus } from "lucide-react";
import { ServiceLayout } from "./service-layout";
import { ServiceAside } from "./service-aside";
import { ProviderPicker } from "@/components/dashboard/provider-picker";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { ApiProduct, WalletBalance } from "@/lib/api";

export function EducationForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const eduProducts = (products ?? []).filter((p) => p.category === "EDUCATION" && p.is_active);

  const providers = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of eduProducts) {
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
  }, [eduProducts]);

  const [provider, setProvider] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [qty, setQty] = React.useState(1);
  const [open, setOpen] = React.useState(false);

  const matchedProduct = eduProducts.find((p) => p.provider === provider);
  const unit = matchedProduct ? Number(matchedProduct.selling_price) : 0;
  const total = unit * qty;
  const validPhone = /^0\d{10}$/.test(phone);
  const canPay = validPhone && qty >= 1 && !!matchedProduct;

  if (loading) {
    return (
      <ServiceLayout title="Education Payments" description="Buy WAEC, JAMB and NECO PINs and tokens."         aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}>
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      </ServiceLayout>
    );
  }

  return (
    <ServiceLayout
      title="Education Payments"
      description="Buy WAEC, JAMB and NECO PINs and tokens."
      aside={
        <ServiceAside
          tips={[
            "PINs are delivered to your phone and email instantly.",
            "Keep your PIN safe — it can only be used once.",
            "You can buy multiple PINs in a single payment.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Select service</Label>
          <ProviderPicker
            providers={providers}
            value={provider}
            onChange={setProvider}
            columns={3}
          />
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

        <div className="flex items-center justify-between rounded-xl border border-border p-4">
          <div>
            <p className="text-sm font-medium text-foreground">Quantity</p>
            <p className="text-xs text-muted-foreground">{unit > 0 ? `${formatNaira(unit)} each` : "Select a service"}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-6 text-center font-semibold text-foreground">{qty}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Button
          variant="accent"
          size="lg"
          className="w-full"
          disabled={!canPay}
          onClick={() => setOpen(true)}
        >
          <GraduationCap className="h-4 w-4" />
          {canPay ? `Pay ${formatNaira(total)}` : "Buy PIN"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={provider}
        amount={total}
        summary={[
          { label: "Service", value: provider },
          { label: "Quantity", value: String(qty) },
          { label: "Phone", value: phone },
        ]}
      />
    </ServiceLayout>
  );
}
