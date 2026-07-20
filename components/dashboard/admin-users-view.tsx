"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search, UserPlus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetch } from "@/hooks/use-api";
import { formatNaira, formatDate } from "@/lib/utils";
import type { ApiUser } from "@/lib/api";

export function AdminUsersView() {
  const { data: users, loading } = useFetch<ApiUser[]>("/api/v1/admin/users/");
  const [search, setSearch] = React.useState("");

  const userList = users ?? [];
  const filtered = userList.filter((u) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (u.name || "").toLowerCase().includes(q) ||
      (u.username || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage all registered users on the platform."
        action={
          <Button asChild size="sm">
            <Link href="/dashboard/admin/users/create">
              <UserPlus className="h-4 w-4" />
              Create user
            </Link>
          </Button>
        }
      />

      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, email or username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-11"
        />
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Balance</th>
                  <th className="pb-3 font-medium">Joined</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground">
                      No users found.
                    </td>
                  </tr>
                )}
                {filtered.map((u) => {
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
                      <td className="py-3 text-muted-foreground">{formatDate(u.date_joined)}</td>
                      <td className="py-3 text-right">
                        <Button asChild variant="ghost" size="sm">
                          <Link href={`/dashboard/admin/users/${u.id}`}>
                            View
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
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
