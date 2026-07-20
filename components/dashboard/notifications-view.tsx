"use client";

import * as React from "react";
import { Receipt, Gift, ShieldAlert, Settings2, CheckCheck, BellOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NotificationItem } from "@/types";
import { NOTIFICATIONS } from "@/data/notifications";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, timeAgo } from "@/lib/utils";

const CATEGORY_META: Record<
  NotificationItem["category"],
  { icon: LucideIcon; className: string }
> = {
  transaction: { icon: Receipt, className: "bg-teal/12 text-teal" },
  promo: { icon: Gift, className: "bg-yellow/15 text-yellow-600 dark:text-yellow" },
  security: { icon: ShieldAlert, className: "bg-destructive/12 text-destructive" },
  system: { icon: Settings2, className: "bg-muted text-foreground" },
};

const FILTERS = ["all", "unread", "transaction", "promo", "security"] as const;
type Filter = (typeof FILTERS)[number];

export function NotificationsView() {
  const [items, setItems] = React.useState(NOTIFICATIONS);
  const [filter, setFilter] = React.useState<Filter>("all");

  const unread = items.filter((n) => !n.read).length;

  const visible = items.filter((n) => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.read;
    return n.category === filter;
  });

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const toggleRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description={unread > 0 ? `You have ${unread} unread notifications.` : "You're all caught up."}
        action={
          <Button variant="outline" onClick={markAllRead} disabled={unread === 0}>
            <CheckCheck className="h-4 w-4" /> Mark all read
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors",
              filter === f
                ? "bg-teal text-white"
                : "bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <Card className="divide-y divide-border p-2">
        {visible.length > 0 ? (
          visible.map((n) => {
            const meta = CATEGORY_META[n.category];
            const Icon = meta.icon;
            return (
              <button
                key={n.id}
                onClick={() => toggleRead(n.id)}
                className="flex w-full items-start gap-4 rounded-xl p-3 text-left transition-colors hover:bg-muted"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    meta.className
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-teal" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{timeAgo(n.date)}</p>
                </div>
              </button>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <BellOff className="h-10 w-10 text-muted-foreground" />
            <p className="mt-3 font-medium text-foreground">Nothing here</p>
            <p className="text-sm text-muted-foreground">No notifications match this filter.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
