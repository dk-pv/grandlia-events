"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { divisionOf, divisionOrder, divisions } from "@/content/site";
import { cn } from "@/lib/utils";
import { ArrowRight } from "./icons";
import { DivisionLockup } from "./ui";

/**
 * "The Grandlia family": the three divisions in the footer, the current one marked. Client-side only to read the path,
 * so one server-rendered footer serves Events and Weddings alike.
 */
export function FamilyNav({ className }: { className?: string }) {
  const here = divisionOf(usePathname());
  return (
    <nav aria-label="The Grandlia family" className={cn("grid gap-x-10 gap-y-6 border-y border-ivory/10 py-8 md:grid-cols-[auto_1fr] md:items-center", className)}>
      <p className="eyebrow">The Grandlia family</p>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
        {divisionOrder.map((d) => {
          const current = d === here;
          return (
            <li key={d}>
              <Link href={divisions[d].href} aria-current={current ? "true" : undefined} className="group block">
                <span className={cn("flex items-center gap-2 font-serif text-[1.375rem] leading-tight transition-colors", current ? "text-gold-light" : "text-ivory group-hover:text-gold-light")}>
                  {divisions[d].name}
                  {current ? (
                    <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.16em] text-gold uppercase">· You are here</span>
                  ) : (
                    <ArrowRight aria-hidden className="size-3.5 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
                  )}
                </span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-mist">{divisions[d].line}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The footer's logo for the current division (the Events footer also serves Weddings). */
export function FooterMark({ className }: { className?: string }) {
  return <DivisionLockup division={divisionOf(usePathname())} className={className} />;
}
