"use client";

import { useEffect } from "react";
import { countVisit } from "@/lib/visitor";

/** Reports the address of a page that doesn't exist, so it can be redirected in the dashboard. */
export function Missing() {
  useEffect(() => countVisit(true), []);
  return null;
}
