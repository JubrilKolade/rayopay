"use client";

import * as React from "react";
import { Tv } from "lucide-react";
import { ServiceLayout } from "./service-layout";
import { ServiceAside } from "./service-aside";
import { ProviderPicker } from "@/components/dashboard/provider-picker";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatNaira } from "@/lib/utils";
import { useFetch } from "@/hooks/use-api";
import type { ApiProduct, WalletBalance } from "@/lib/api";

export function CableForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const cableProducts = (products ?? []).filter((p) => p.category === "CABLE" && p.is_active);

  const providers = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of cableProducts) {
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
  }, [cableProducts]);

  const [provider, setProvider] = React.useState("");
  const [smartcard, setSmartcard] = React.useState("");
  const [pkg, setPkg] = React.useState<ApiProduct | null>(null);
  const [open, setOpen] = React.useState(false);

  const packages = cableProducts.filter((p) => p.provider === provider);
  const validCard = /^\d{10,11}$/.test(smartcard);
  const canPay = validCard && !!pkg;

  if (loading) {
    return (
      <ServiceLayout title="Cable TV" description="Renew your DStv, GOtv, StarTimes or Showmax subscription."         aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}>
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      </ServiceLayout>
    );
  }

  return (
    <ServiceLayout
      title="Cable TV"
      description="Renew your DStv, GOtv, StarTimes or Showmax subscription."
      aside={
        <ServiceAside
          tips={[
            "Subscriptions are activated within minutes.",
            "Enter the smartcard/IUC number linked to your decoder.",
            "You can renew early — the new period stacks on top.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Provider</Label>
          <ProviderPicker
            providers={providers}
            value={provider}
            onChange={(id) => {
              setProvider(id);
              setPkg(null);
            }}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="smartcard">Smartcard / IUC number</Label>
          <Input
            id="smartcard"
            inputMode="numeric"
            placeholder="1234567890"
            value={smartcard}
            onChange={(e) => setSmartcard(e.target.value.replace(/\D/g, "").slice(0, 11))}
          />
          {smartcard && !validCard && (
            <p className="text-xs text-destructive">Enter a valid smartcard number.</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Package</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            {packages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPkg(p)}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-4 text-left transition-all",
                  pkg?.id === p.id
                    ? "border-teal ring-2 ring-teal/30"
                    : "border-border hover:border-teal/40"
                )}
              >
                <div>
                  <p className="font-semibold text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.description || "Monthly"}</p>
                </div>
                <p className="font-bold text-foreground">{formatNaira(Number(p.selling_price))}</p>
              </button>
            ))}
            {packages.length === 0 && provider && (
              <p className="col-span-2 py-8 text-center text-sm text-muted-foreground">
                No packages available for this provider.
              </p>
            )}
          </div>
        </div>

        <Button
          variant="accent"
          size="lg"
          className="w-full"
          disabled={!canPay}
          onClick={() => setOpen(true)}
        >
          <Tv className="h-4 w-4" />
          {pkg ? `Pay ${formatNaira(Number(pkg.selling_price))}` : "Renew subscription"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${provider} Subscription`}
        amount={pkg ? Number(pkg.selling_price) : 0}
        summary={[
          { label: "Provider", value: provider },
          { label: "Package", value: pkg?.name ?? "" },
          { label: "Smartcard", value: smartcard },
        ]}
      />
    </ServiceLayout>
  );
}
