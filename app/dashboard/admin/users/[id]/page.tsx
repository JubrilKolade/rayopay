"use client";

import * as React from "react";
import { AdminUserDetailView } from "@/components/dashboard/admin-user-detail-view";

export default function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  return <AdminUserDetailView userId={Number(id)} />;
}
