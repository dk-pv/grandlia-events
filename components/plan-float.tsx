"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { contactHref, divisionOf } from "@/content/site";
import { ArrowRight } from "./icons";

/**
 * Floating "Plan Your Event", stacked above the WhatsApp button (styles .plan-float in app/globals.css). It goes to the
 * existing enquiry form: preselected with the service on a service page, with luxury weddings across the Weddings
 * division, /contact#your-event (the form itself) everywhere else.
 *
 * Always shown, with one exception: on the home page it is hidden while any of the hero ([data-hero]) is on screen, where
 * the hero's own Plan Your Event already shows. One IntersectionObserver toggles `inert` on the element directly (hidden,
 * untabbable and styled by it), so scrolling never re-renders React. It renders inert and fades in once the page says so,
 * so it never flashes over the home hero.
 */
export function PlanFloat() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = pathname === "/" ? document.querySelector("[data-hero]") : null;
    if (!el) return;
    el.inert = !!hero;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => {
      el.inert = e.isIntersecting;
    });
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  const preset = pathname.match(/^\/services\/([^/]+)$/)?.[1] ?? (divisionOf(pathname) === "weddings" ? "luxury-weddings" : undefined);
  const href = preset ? contactHref(preset) : `${contactHref()}#your-event`;

  return (
    <Link ref={ref} href={href} inert className="plan-float btn btn-gold">
      Plan Your Event <ArrowRight className="size-4" />
    </Link>
  );
}
