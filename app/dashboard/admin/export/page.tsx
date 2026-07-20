import type { Metadata } from "next";
import { AdminExportView } from "@/components/dashboard/admin-export-view";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin export" };

export default async function AdminExportPage() {
  await requireAdmin();
  return <AdminExportView />;
}
