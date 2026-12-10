"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { divisionOf } from "@/content/site";

/** Picks the piece of site chrome for the current division; Weddings falls back to the Grandlia Events piece when it has none of its own. */
export function Chrome({ events, weddings, rentals }: { events: ReactNode; weddings?: ReactNode; rentals: ReactNode }) {
  const division = divisionOf(usePathname());
  if (division === "rentals") return rentals;
  if (division === "weddings" && weddings !== undefined) return weddings;
  return events;
}
