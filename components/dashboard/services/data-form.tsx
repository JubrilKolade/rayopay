"use client";

import * as React from "react";
import { Wifi } from "lucide-react";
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

export function DataForm() {
  const { data: products, loading } = useFetch<ApiProduct[]>("/api/v1/products/");
  const { data: wallet } = useFetch<WalletBalance>("/api/v1/wallet/balance/");
  const dataProducts = (products ?? []).filter((p) => p.category === "DATA" && p.is_active);

  const networks = React.useMemo(() => {
    const map = new Map<string, { id: string; name: string; color: string; short: string }>();
    for (const p of dataProducts) {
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
  }, [dataProducts]);

  const [network, setNetwork] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [plan, setPlan] = React.useState<ApiProduct | null>(null);
  const [open, setOpen] = React.useState(false);

  const filteredPlans = dataProducts.filter((p) => p.network === network);
  const validPhone = /^0\d{10}$/.test(phone);
  const canPay = validPhone && !!plan;
  const networkName = networks.find((n) => n.id === network)?.name ?? "";

  if (loading) {
    return (
      <ServiceLayout title="Buy Data" description="Affordable data bundles for every network."         aside={<ServiceAside tips={[]} balance={wallet ? Number(wallet.balance) : undefined} />}>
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
      title="Buy Data"
      description="Affordable data bundles for every network."
      aside={
        <ServiceAside
          tips={[
            "Plans are activated instantly after payment.",
            "Popular plans offer the best value for money.",
            "Data works on all compatible devices on the network.",
          ]}
          balance={wallet ? Number(wallet.balance) : undefined}
        />
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Select network</Label>
          <ProviderPicker
            providers={networks}
            value={network}
            onChange={(id) => {
              setNetwork(id);
              setPlan(null);
            }}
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

        <div className="space-y-2">
          <Label>Choose a plan</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredPlans.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlan(p)}
                className={cn(
                  "relative flex items-center justify-between rounded-xl border p-4 text-left transition-all",
                  plan?.id === p.id
                    ? "border-teal ring-2 ring-teal/30"
                    : "border-border hover:border-teal/40"
                )}
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {p.data_size || p.name}{" "}
                    <span className="text-xs font-normal text-muted-foreground">· {p.name}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{p.data_validity || "30 days"}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">{formatNaira(Number(p.selling_price))}</p>
                </div>
              </button>
            ))}
            {filteredPlans.length === 0 && network && (
              <p className="col-span-2 py-8 text-center text-sm text-muted-foreground">
                No data plans available for this network.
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
          <Wifi className="h-4 w-4" />
          {plan ? `Buy ${plan.data_size || plan.name} for ${formatNaira(Number(plan.selling_price))}` : "Buy data"}
        </Button>
      </div>

      <PaymentDialog
        open={open}
        onOpenChange={setOpen}
        title={`${networkName} Data`}
        amount={plan ? Number(plan.selling_price) : 0}
        summary={[
          { label: "Network", value: networkName },
          { label: "Bundle", value: plan ? `${plan.data_size || plan.name} · ${plan.data_validity || "30 days"}` : "" },
          { label: "Phone", value: phone },
        ]}
      />
    </ServiceLayout>
  );
}
