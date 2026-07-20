"use client";

import { Copy, Gift, Share2, Users, Wallet } from "lucide-react";
import { toast } from "sonner";
import { REFERRALS } from "@/data/analytics";
import { CURRENT_USER } from "@/data/user";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/cards/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatNaira } from "@/lib/utils";

const STATUS_VARIANT = {
  active: "success",
  joined: "teal",
  pending: "warning",
} as const;

export function ReferralsView() {
  const link = `https://rayopay.com/r/${CURRENT_USER.referralCode}`;
  const totalEarned = REFERRALS.reduce((s, r) => s + r.earned, 0);
  const activeCount = REFERRALS.filter((r) => r.status === "active").length;

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied`);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Join me on Rayopay", url: link });
      } catch {
        /* user dismissed the share sheet */
      }
    } else {
      copy(link, "Referral link");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referrals"
        description="Invite friends and earn ₦500 for every active referral."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total earned" value={formatNaira(totalEarned)} icon={Wallet} />
        <StatCard
          label="Total referrals"
          value={String(REFERRALS.length)}
          icon={Users}
          accent="bg-yellow/15 text-yellow-600 dark:text-yellow"
        />
        <StatCard
          label="Active referrals"
          value={String(activeCount)}
          icon={Gift}
          accent="bg-success/12 text-success"
        />
      </div>

      <Card className="overflow-hidden bg-brand-gradient p-6 text-white">
        <h2 className="text-lg font-semibold">Your referral link</h2>
        <p className="mt-1 text-sm text-white/70">
          Share your code <span className="font-bold text-yellow">{CURRENT_USER.referralCode}</span>{" "}
          and you both earn when they transact.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm backdrop-blur">
            <span className="truncate">{link}</span>
            <button
              onClick={() => copy(link, "Referral link")}
              aria-label="Copy referral link"
              className="shrink-0 text-white/80 hover:text-white"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
          <Button variant="accent" size="lg" onClick={share}>
            <Share2 className="h-4 w-4" /> Share
          </Button>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="mb-4 font-semibold text-foreground">Referral history</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Earned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {REFERRALS.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 font-medium text-foreground">{r.name}</td>
                  <td className="py-3 text-muted-foreground">{formatDate(r.date)}</td>
                  <td className="py-3">
                    <Badge variant={STATUS_VARIANT[r.status]}>
                      {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="py-3 text-right font-semibold text-foreground">
                    {r.earned > 0 ? formatNaira(r.earned) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
