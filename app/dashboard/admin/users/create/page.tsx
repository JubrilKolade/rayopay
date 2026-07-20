import type { Metadata } from "next";
import { AdminCreateUserView } from "@/components/dashboard/admin-create-user-view";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Create user" };

export default async function AdminCreateUserPage() {
  await requireAdmin();
  return <AdminCreateUserView />;
}
