"use client";

import Link from "next/link";
import { useState } from "react";
import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";
import { IllustrativeTag, Photo } from "./ui";

export type IndexItem = { href: string; title: string; family: string; tagline: string; media: Media };

/**
 * Signature services as an editorial index. Desktop: a numbered list beside one frame that changes to the service under
 * the pointer or keyboard focus; the active row draws a champagne rule and its title steps forward. Phones and tablets:
 * a swipeable rail of photographs instead. Only opacity and transforms animate.
 */
export function ServiceIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      <ul
        className="-mx-[clamp(1.25rem,4.5vw,4.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,4.5vw,4.5rem)] pb-2 [scroll-padding-inline:clamp(1.25rem,4.5vw,4.5rem)] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {items.map((s, i) => (
          <li key={s.href} className="w-[72vw] max-w-[21rem] shrink-0 snap-start">
            <Link href={s.href} className="media-card relative block aspect-[4/5] overflow-hidden bg-charcoal">
              <Photo media={s.media} alt="" fill sizes="(min-width: 640px) 21rem, 72vw" className="media-img object-cover" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent" />
              <IllustrativeTag media={s.media} className="top-4 bottom-auto left-4" />
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="eyebrow block">
                  {String(i + 1).padStart(2, "0")} · {s.family}
                </span>
                <span className="display mt-2 block text-title-xs">{s.title}</span>
                <span className="mt-1.5 block text-sm text-ivory/70">{s.tagline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <ol className="lg:col-span-6">
          {items.map((s, i) => (
            <li key={s.href}>
              <Link
                href={s.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative flex items-center gap-7 py-[1.1rem]"
              >
                {/* Hairline under every row; the active row's champagne rule draws over it. */}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-ivory/10" />
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-700 ease-luxe",
                    active === i ? "scale-x-100" : "scale-x-0",
                  )}
                />
                <span className={cn("w-7 text-[0.6875rem] font-semibold tracking-[0.2em] transition-colors duration-500", active === i ? "text-gold" : "text-mist/50")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "display flex-1 text-title-sm transition-[color,translate] duration-700 ease-luxe",
                    active === i ? "translate-x-2 text-ivory" : "text-ivory/40",
                  )}
                >
                  {s.title}
                </span>
                <ArrowUpRight className={cn("size-5 shrink-0 transition-[color,translate] duration-700 ease-luxe", active === i ? "translate-x-0.5 -translate-y-0.5 text-gold" : "text-ivory/20")} />
              </Link>
            </li>
          ))}
        </ol>

        <div className="lg:col-span-5 lg:col-start-8">
          <Link href={items[active].href} tabIndex={-1} aria-hidden className="media-card relative block aspect-[6/5] overflow-hidden bg-charcoal">
            {items.map((s, i) => (
              <div
                key={s.href}
                className={cn("absolute inset-0 transition-[opacity,scale] duration-1000 ease-luxe", active === i ? "scale-100 opacity-100" : "scale-[1.05] opacity-0")}
              >
                <Photo media={s.media} alt="" fill sizes="(min-width: 1920px) 34vw, 40vw" className="media-img object-cover" />
                <IllustrativeTag media={s.media} className="top-4 right-4 bottom-auto left-auto" />
              </div>
            ))}
            <span className="media-veil absolute inset-0" />
          </Link>
          <p className="mt-5 flex items-baseline justify-between gap-6">
            <span className="eyebrow">{items[active].family}</span>
            <span className="font-serif text-lg text-ivory/75 italic">{items[active].tagline}</span>
          </p>
        </div>
      </div>
    </>
  );
}
