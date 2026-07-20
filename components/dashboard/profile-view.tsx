"use client";

import { BadgeCheck, Calendar, Mail, Phone, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useRole } from "@/components/dashboard/role-context";
import { useFetch } from "@/hooks/use-api";
import { formatDate } from "@/lib/utils";
import type { ApiUser } from "@/lib/api";

export function ProfileView() {
  const { user: ctxUser } = useRole();
  const { data: user, loading } = useFetch<ApiUser>("/api/v1/auth/me/");

  const u = user || ctxUser;
  const initials = (u.name || u.username || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile updated");
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Profile" description="Manage your personal information and verification." />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Manage your personal information and verification." />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <Card className="p-6 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient text-2xl font-bold text-white">
            {initials}
          </div>
          <h2 className="mt-4 text-lg font-semibold text-foreground">{u.name || u.username}</h2>
          <div className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <BadgeCheck className="h-4 w-4 text-teal" />
            {u.role === "ADMIN" ? "Admin" : "User"} account
          </div>

          <dl className="mt-6 space-y-3 text-left text-sm">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="truncate text-foreground">{u.email || "—"}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{u.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">Member since {formatDate(u.date_joined)}</span>
            </div>
          </dl>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-success/10 p-3 text-sm">
            <span className="flex items-center gap-2 font-medium text-success">
              <ShieldCheck className="h-4 w-4" /> Account active
            </span>
            <Badge variant="success">{u.status || "Active"}</Badge>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-foreground">Personal information</h3>
          <form onSubmit={onSave} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="first_name">First name</Label>
                <Input id="first_name" defaultValue={u.first_name} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="last_name">Last name</Label>
                <Input id="last_name" defaultValue={u.last_name} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={u.email} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" defaultValue={u.phone} />
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="accent">
                Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
