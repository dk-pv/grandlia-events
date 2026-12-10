"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { WhatsApp } from "./icons";

/**
 * The one floating action: WhatsApp, as a dark disc with a champagne ring (styles .wa-* in app/globals.css), with a
 * "Let's Talk" label on pointer devices. Hidden when a page opens; it rises in once the page's opening section ([data-hero])
 * has left the top half of the screen (a page without that marker never shows it), and steps aside (leaving the tab order) while the closing contact band or the footer is on
 * screen ([data-contact-zone]) or while a call to action reaches its bottom-right corner. Never shown on /contact, which
 * is all contact options. Three IntersectionObservers, no scroll listener; a change must hold for 150ms before it shows,
 * so crossing a section boundary back and forth never makes the button blink.
 */
export function QuickContact({ href, label = "Let’s Talk" }: { href: string; label?: string }) {
  const pathname = usePathname();
  // The page the button is revealed on (null: hidden). Tied to the path, so a navigation hides it at once.
  const [shownOn, setShownOn] = useState<string | null>(null);

  useEffect(() => {
    if (pathname === "/contact") return;
    let heroInView = true;
    const blocking = new Set<Element>();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const apply = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setShownOn(!heroInView && blocking.size === 0 ? pathname : null), 150);
    };
    const track = (entries: IntersectionObserverEntry[]) => {
      for (const e of entries) {
        if (e.isIntersecting) blocking.add(e.target);
        else blocking.delete(e.target);
      }
      apply();
    };

    // The page's opening section, marked data-hero wherever it sits in the markup, counts as in view while any of it is in
    // the top half of the screen. No marker: the button stays hidden rather than guessing.
    const hero = document.querySelector("[data-hero]");
    const heroIO = new IntersectionObserver(
      ([e]) => {
        heroInView = e.isIntersecting;
        apply();
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    if (hero) heroIO.observe(hero);
    // Closing contact band and footer: any part on screen.
    const zones = new IntersectionObserver(track);
    document.querySelectorAll("[data-contact-zone]").forEach((el) => zones.observe(el));
    // The button's own corner, a 7.5rem square at the bottom right: any button or text-link call to action (or anything
    // marked data-corner-clear) passing under it. ponytail: measured once per page; a mobile URL bar resizing shifts it a little.
    const corner = new IntersectionObserver(track, { rootMargin: `-${Math.max(0, innerHeight - 120)}px 0px 0px -${Math.max(0, innerWidth - 120)}px` });
    document.querySelectorAll("[data-corner-clear], main .btn, main .link-cta").forEach((el) => corner.observe(el));

    return () => {
      clearTimeout(timer);
      heroIO.disconnect();
      zones.disconnect();
      corner.disconnect();
    };
  }, [pathname]);

  const shown = shownOn === pathname;
  return (
    <aside
      aria-label="Quick contact"
      inert={!shown}
      className={cn("wa-float fixed z-30 transition duration-[400ms] ease-luxe print:hidden", !shown && "pointer-events-none translate-y-3 opacity-0")}
    >
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Grandlia on WhatsApp (opens in a new tab)" className="wa">
        <span aria-hidden className="wa-label">
          {label}
        </span>
        <span className="wa-disc">
          <WhatsApp className="size-6" />
        </span>
      </a>
    </aside>
  );
}
