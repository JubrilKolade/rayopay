"use client";

import * as React from "react";
import { Globe } from "lucide-react";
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

export function BroadbandForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const broadbandProducts = (products ?? []).filter((p) => p.category === "BROADBAND" && p.is_active);

  const providers = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of broadbandProducts) {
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
  }, [broadbandProducts]);

  const [provider, setProvider] = React.useState("");
  const [account, setAccount] = React.useState("");
  const [pkg, setPkg] = React.useState<ApiProduct | null>(null);
  const [open, setOpen] = React.useState(false);

  const plans = broadbandProducts.filter((p) => p.provider === provider);
  const validAccount = /^\d{10,11}$/.test(account);
  const canPay = validAccount && !!pkg;

  if (loading) {
    return (
      <ServiceLayout
        title="Broadband"
        description="Pay for your ISP subscription."
        aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}
      >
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
      title="Broadband"
      description="Pay for your ISP subscription."
      aside={
        <ServiceAside
          tips={[
            "Payments are processed within minutes.",
            "Enter the account number linked to your ISP subscription.",
            "You can pay early — the new period stacks on top.",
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
          <Label htmlFor="account-number">Account number</Label>
          <Input
            id="account-number"
            inputMode="numeric"
            placeholder="1234567890"
            value={account}
            onChange={(e) => setAccount(e.target.value.replace(/\D/g, "").slice(0, 11))}
          />
          {account && !validAccount && (
            <p className="text-xs text-destructive">Enter a valid account number.</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Plan</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            {plans.map((p) => (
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
            {plans.length === 0 && provider && (
              <p className="col-span-2 py-8 text-center text-sm text-muted-foreground">
                No plans available for this provider.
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
          <Globe className="h-4 w-4" />
          {pkg ? `Pay ${formatNaira(Number(pkg.selling_price))}` : "Pay broadband"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${provider} Subscription`}
        amount={pkg ? Number(pkg.selling_price) : 0}
        summary={[
          { label: "Provider", value: provider },
          { label: "Plan", value: pkg?.name ?? "" },
          { label: "Account number", value: account },
        ]}
      />
    </ServiceLayout>
  );
}
