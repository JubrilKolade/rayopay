import type { Metadata } from "next";
import { AdminAnalyticsView } from "@/components/dashboard/admin-analytics-view";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin analytics" };

export default async function AdminPage() {
  // Server-enforced: non-admins get a real 404 before any content is sent.
  await requireAdmin();
  return <AdminAnalyticsView />;
}
