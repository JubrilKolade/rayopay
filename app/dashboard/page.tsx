"use client";

import Link from "next/link";
import { ArrowUpRight, Receipt, TrendingUp, Wallet, Users } from "lucide-react";
import { WalletCard } from "@/components/cards/wallet-card";
import { StatCard } from "@/components/cards/stat-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { SpendingChart } from "@/components/charts/spending-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useRole } from "@/components/dashboard/role-context";
import { useFetch } from "@/hooks/use-api";
import { formatNaira } from "@/lib/utils";
import type { ApiTransaction } from "@/lib/api";

export default function DashboardPage() {
  const { isAdmin, user } = useRole();
  const { data: balanceData, loading: balanceLoading } = useFetch<{ balance: string }>("/api/v1/wallet/balance/");
  const { data: txData, loading: txLoading } = useFetch<ApiTransaction[]>("/api/v1/transactions/");

  const txList = txData ?? [];
  const loading = balanceLoading || txLoading;
  const totalSpent = txList
    .filter((t) => t.transaction_type !== "DEPOSIT" && t.status === "SUCCESS")
    .reduce((s, t) => s + Number(t.amount), 0);
  const txCount = txList.length;
  const userBalance = balanceData ? Number(balanceData.balance) : 0;

  if (isAdmin) {
    return (
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Welcome back, {user.first_name || user.username}
            </h1>
            <Badge variant="teal">Admin</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Platform overview and key metrics at a glance.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total revenue" value="₦2.14M" change={27.7} icon={TrendingUp} />
          <StatCard
            label="Volume processed"
            value="₦79.3M"
            change={28.1}
            icon={Wallet}
            accent="bg-teal/12 text-teal"
          />
          <StatCard
            label="Active users"
            value="12,480"
            change={6.4}
            icon={Users}
            accent="bg-yellow/15 text-yellow-600 dark:text-yellow"
          />
          <StatCard
            label="Transactions"
            value={loading ? "—" : String(txCount)}
            change={11.9}
            icon={Receipt}
            accent="bg-success/12 text-success"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-foreground">Revenue &amp; volume</h2>
                <p className="text-xs text-muted-foreground">Platform fees vs volume, last 6 months</p>
              </div>
              <Link
                href="/dashboard/admin"
                className="flex items-center gap-1 text-xs font-medium text-teal hover:underline"
              >
                Full analytics <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <SpendingChart />
          </Card>

          <Card className="p-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Recent activity</h2>
              <Link
                href="/dashboard/transactions"
                className="flex items-center gap-1 text-xs font-medium text-teal hover:underline"
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <RecentTransactions limit={5} transactions={txList} />
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Hi {user.first_name || user.username} 👋
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your account today.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <WalletCard balance={userBalance} />
        <div className="grid grid-cols-2 gap-4">
          {loading ? (
            <>
              <Skeleton className="h-[88px] rounded-xl" />
              <Skeleton className="h-[88px] rounded-xl" />
              <Skeleton className="h-[88px] rounded-xl" />
              <Skeleton className="h-[88px] rounded-xl" />
            </>
          ) : (
            <>
              <StatCard label="Total spent" value={formatNaira(totalSpent)} change={12} icon={TrendingUp} />
              <StatCard
                label="Transactions"
                value={String(txCount)}
                change={8}
                icon={Receipt}
                accent="bg-yellow/15 text-yellow-600 dark:text-yellow"
              />
              <StatCard
                label="Wallet balance"
                value={formatNaira(userBalance)}
                icon={Wallet}
                accent="bg-success/12 text-success"
              />
              <StatCard
                label="Referral earnings"
                value="₦0"
                change={0}
                icon={Users}
                accent="bg-navy/10 text-navy dark:bg-white/10 dark:text-white"
              />
            </>
          )}
        </div>
      </div>

      <QuickActions />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Spending overview</h2>
              <p className="text-xs text-muted-foreground">Funding vs spending, last 6 months</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-teal" /> Funding
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-yellow" /> Spending
              </span>
            </div>
          </div>
          <SpendingChart />
        </Card>

        <Card className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Recent activity</h2>
            <Link
              href="/dashboard/transactions"
              className="flex items-center gap-1 text-xs font-medium text-teal hover:underline"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <RecentTransactions limit={5} transactions={txList} />
        </Card>
      </div>
    </div>
  );
}
