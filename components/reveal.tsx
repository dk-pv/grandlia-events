"use client";

import { useEffect } from "react";

const PENDING = ":is([data-reveal],[data-unveil],[data-draw]):not([data-shown])";

/**
 * Plays scroll reveals once, in full (styles in app/globals.css): one IntersectionObserver marks each [data-reveal],
 * [data-unveil] and [data-draw] element with data-shown as it enters the screen. A MutationObserver picks up elements
 * that arrive later (client navigations, streamed sections). Every marked element carries suppressHydrationWarning: a
 * streamed section can be marked a moment before React hydrates it, and the attribute is set outside React on purpose.
 * Mounted once, in the root layout; does nothing under reduced motion. (The layout's pre-paint script sets data-motion first; setting it here too covers development, where
 * React's Strict Mode remount clears attributes on <html>.)
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.setAttribute("data-motion", "io");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    const watched = new WeakSet<Element>();
    let frame = 0;
    const scan = () => {
      frame = 0;
      for (const el of document.querySelectorAll(PENDING)) {
        if (watched.has(el)) continue;
        watched.add(el);
        io.observe(el);
      }
    };
    const mo = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(scan);
    });
    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
