import type { Metadata } from "next";
import { AdminUsersView } from "@/components/dashboard/admin-users-view";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin users" };

export default async function AdminUsersPage() {
  await requireAdmin();
  return <AdminUsersView />;
}
