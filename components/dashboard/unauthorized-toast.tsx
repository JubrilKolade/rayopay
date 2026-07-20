"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

export function UnauthorizedToast() {
  const params = useSearchParams();

  useEffect(() => {
    if (params.get("denied")) {
      toast.error("You don't have permission to access that page.");
    }
  }, [params]);

  return null;
}
