"use client";

import { createContext, useContext } from "react";
import { setWording } from "@/lib/wording";

const SiteDataContext = createContext(null);

/** Hands company details, menu names and plan features to the interactive parts of the page. */
export function SiteData({ value, children }) {
  setWording(value.wording);
  return <SiteDataContext value={value}>{children}</SiteDataContext>;
}

export const useSiteData = () => useContext(SiteDataContext);
