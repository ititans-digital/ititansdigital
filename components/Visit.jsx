"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { countVisit, recordVisit, track } from "@/lib/visitor";

export function Visit() {
  const pathname = usePathname();
  useEffect(() => {
    countVisit();
    recordVisit();
    track("page_view");
  }, [pathname]);
  return null;
}
