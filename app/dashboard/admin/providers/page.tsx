import type { Metadata } from "next";
import { AdminProvidersView } from "@/components/dashboard/admin-providers-view";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin providers" };

export default async function AdminProvidersPage() {
  await requireAdmin();
  return <AdminProvidersView />;
}
