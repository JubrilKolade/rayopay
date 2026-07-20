"use client";

import {
  Receipt,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { ServiceUsageChart } from "@/components/charts/service-usage-chart";
import { useFetch } from "@/hooks/use-api";
import { formatNaira } from "@/lib/utils";
import type { ApiUser, ApiTransaction } from "@/lib/api";

export function AdminAnalyticsView() {
  const { data: users, loading: usersLoading } = useFetch<ApiUser[]>("/api/v1/admin/users/");
  const { data: txns, loading: txnsLoading } = useFetch<ApiTransaction[]>("/api/v1/admin/transactions/");

  const userList = users ?? [];
  const txList = txns ?? [];
  const activeUsers = userList.filter((u) => u.status === "active" || !u.status).length;
  const totalVolume = txList.reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin analytics"
        description="Platform-wide revenue, usage and customer insights."
        action={<Badge variant="teal">Admin view</Badge>}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total users"
          value={usersLoading ? "—" : String(userList.length)}
          icon={Users}
          accent="bg-teal/12 text-teal"
        />
        <StatCard
          label="Active users"
          value={usersLoading ? "—" : String(activeUsers)}
          icon={UserPlus}
          accent="bg-success/12 text-success"
        />
        <StatCard
          label="Total transactions"
          value={txnsLoading ? "—" : String(txList.length)}
          icon={Receipt}
          accent="bg-yellow/15 text-yellow-600 dark:text-yellow"
        />
        <StatCard
          label="Total volume"
          value={txnsLoading ? "—" : formatNaira(totalVolume, { compact: true })}
          icon={TrendingUp}
          accent="bg-navy/10 text-navy dark:bg-white/10 dark:text-white"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Revenue &amp; volume</h2>
              <p className="text-xs text-muted-foreground">Platform fees vs volume processed</p>
            </div>
          </div>
          <RevenueChart />
        </Card>

        <Card className="p-5">
          <h2 className="mb-1 font-semibold text-foreground">Service usage</h2>
          <p className="mb-4 text-xs text-muted-foreground">Transaction volume by service line</p>
          <ServiceUsageChart />
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 font-semibold text-foreground">Users</h2>
        <div className="overflow-x-auto">
          {usersLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Balance</th>
                </tr>
              </thead>
              <tbody>
                {userList.map((u) => {
                  const initials = (u.name || u.username || "U")
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2);
                  return (
                    <tr key={u.id} className="border-b border-border last:border-0">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">{u.name || u.username}</p>
                            <p className="truncate text-xs text-muted-foreground">{u.email || u.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge variant={u.role === "ADMIN" ? "teal" : "outline"}>
                          {u.role === "ADMIN" ? "Admin" : "User"}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <Badge variant={u.status === "active" || !u.status ? "success" : "warning"}>
                          {u.status || "Active"}
                        </Badge>
                      </td>
                      <td className="py-3 text-right font-medium text-foreground">
                        {formatNaira(Number(u.balance))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  accent: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-foreground">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </Card>
  );
}
