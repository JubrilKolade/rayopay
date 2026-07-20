"use client";

import * as React from "react";
import { Sidebar, MobileSidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { RoleProvider } from "@/components/dashboard/role-context";
import { UnauthorizedToast } from "@/components/dashboard/unauthorized-toast";
import type { UserRole } from "@/types";
import type { ApiUser } from "@/lib/api";

export function DashboardShell({
  initialRole,
  user,
  children,
}: {
  initialRole: UserRole;
  user: ApiUser;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <RoleProvider initialRole={initialRole} user={user}>
      <UnauthorizedToast />
      <div className="min-h-screen bg-background">
        <Sidebar />
        <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
        <div className="lg:pl-64">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </RoleProvider>
  );
}
