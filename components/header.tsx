"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, type PointerEvent, useEffect, useId, useRef, useState } from "react";
import type { EventGroup, Media } from "@/content/types";
import { contactHref, type Division, divisionOf, divisionOrder, divisions, site, weddingsHello, whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";
import { HeaderShell } from "./header-shell";
import { ArrowRight, ChevronDown, Close, Instagram, Phone, WhatsApp } from "./icons";
import { rentalsHello, rentalsSections } from "./rentals";
import { DivisionLockup, IllustrativeTag, Photo } from "./ui";

export type NavService = { slug: string; title: string; tagline: string; group: EventGroup };
type NavItem = { href: string; label: string };
type Specialist = Exclude<Division, "events">;

type Props = {
  /** Grandlia Events pages (getNav: Testimonials and Journal appear once they hold genuine content). */
  nav: NavItem[];
  services: NavService[];
  groups: { id: EventGroup; label: string }[];
  /** Image for the mobile curtain menu. */
  menuFeature: Media;
  /** Image for the desktop services menu. */
  servicesFeature: Media;
  /** Card images for the Weddings & Rentals menu. */
  divisionMedia: Record<Specialist, Media>;
};

/** The specialist divisions' own links: sections of their landing pages (full paths, so they work from any page). */
const sectionLinks: Record<Specialist, NavItem[]> = {
  weddings: [
    { href: "/weddings#services", label: "Services" },
    { href: "/weddings#gallery", label: "Gallery" },
    { href: "/weddings#experience", label: "Experience" },
    { href: "/weddings#enquire", label: "Enquire" },
  ],
  rentals: [...rentalsSections, { href: "#rental-request", label: "Your request" }].map((s) => ({ ...s, href: `${site.rentals.url}${s.href}` })),
};

/** Each division's primary action, offered in the mobile menu (never as a button in the bar). */
const actions: Record<Division, NavItem> = {
  events: { href: contactHref(), label: "Plan Your Event" },
  weddings: { href: contactHref("luxury-weddings"), label: "Plan Your Wedding" },
  rentals: { href: `${site.rentals.url}#rental-request`, label: "Request Rentals" },
};

const hello: Record<Division, string | undefined> = { events: undefined, weddings: weddingsHello, rentals: rentalsHello };

/** One open dropdown at a time: the header owns the state; each dropdown gets its own view of it. */
type MenuControl = { open: boolean; onOpenChange: (open: boolean) => void };

/**
 * Shared dropdown behaviour (Services and Weddings & Rentals). Click, tap, Enter and Space toggle (native button);
 * a mouse pointer opens it on hover with a short grace period to reach the panel, and a click then pins it open. Escape
 * closes it and returns focus to the trigger; so do an outside click or tap, focus leaving it, a chosen link, and a new page.
 * `openOnFocus`: the Services link also opens its panel when it receives keyboard focus (its behaviour before this menu).
 */
function useDropdown<R extends HTMLElement, T extends HTMLElement>({ open, onOpenChange }: MenuControl, openOnFocus = false) {
  const root = useRef<R>(null);
  const trigger = useRef<T>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pinned = useRef(false);
  const returning = useRef(false);

  const close = () => {
    clearTimeout(timer.current);
    pinned.current = false;
    onOpenChange(false);
  };
  const show = () => {
    clearTimeout(timer.current);
    onOpenChange(true);
  };

  useEffect(() => {
    if (!open) {
      pinned.current = false;
      return;
    }
    // Focus does not always move on touch screens, so a tap outside is caught directly.
    const away = (e: globalThis.PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return;
      pinned.current = false;
      onOpenChange(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, onOpenChange]);

  const rootProps = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "mouse") show();
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || pinned.current) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => onOpenChange(false), 180);
    },
    onFocus: () => {
      if (!openOnFocus) return;
      if (returning.current) returning.current = false;
      else show();
    },
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
    },
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key !== "Escape" || !open) return;
      e.preventDefault();
      close();
      // Already on the trigger: focus() would not fire again, so leave the flag unset.
      if (document.activeElement !== trigger.current) {
        returning.current = openOnFocus;
        trigger.current?.focus();
      }
    },
  };
  // Opened by hovering, a click pins it; a click on a pinned (or closed) menu toggles it.
  const toggle = () => {
    clearTimeout(timer.current);
    if (open && pinned.current) close();
    else {
      pinned.current = true;
      onOpenChange(true);
    }
  };
  return { root, trigger, rootProps, toggle, close };
}

/**
 * One header for the three divisions. Logo on the left, then the division's own links (Events: its pages, with the
 * Services mega menu; Weddings and Rentals: the sections of their pages), then the two division controls: Grandlia
 * Events (always /) and Weddings & Rentals (a menu of the two specialist divisions). Below 1280px the links move into
 * the full-screen menu; below 1024px the division controls do too, where the three divisions lead the menu.
 * Events keeps the dark bar; Weddings and Rentals use a light one (data-division, app/globals.css).
 */
export function Header({ nav, services, groups, menuFeature, servicesFeature, divisionMedia }: Props) {
  const pathname = usePathname();
  const division = divisionOf(pathname);
  const tone = division === "events" ? "dark" : "light";
  const menu = useRef<HTMLDialogElement>(null);
  const closeSheet = () => menu.current?.close();
  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  // Which dropdown is open, and on which page: a navigation closes it without an effect.
  const [openMenu, setOpenMenu] = useState<{ id: string; path: string } | null>(null);
  const control = (id: string): MenuControl => ({
    open: openMenu?.id === id && openMenu.path === pathname,
    onOpenChange: (o) => setOpenMenu((cur) => (o ? { id, path: pathname } : cur?.id === id ? null : cur)),
  });

  const links = division === "events" ? nav : sectionLinks[division];
  const menuLinks = division === "events" ? [{ href: "/", label: "Home" }, ...nav] : links;

  return (
    <HeaderShell division={division}>
      <div className="header-bar">
        <div className="header-row container-luxe flex items-center gap-6">
          <Link href={divisions[division].href} className="nav-logo block shrink-0" aria-label={`${divisions[division].name}, home`}>
            {/* Above the fold on every page: load eagerly so the brand mark never pops in late. */}
            <DivisionLockup division={division} tone={tone} eager className="h-9 text-lg min-[22.5rem]:h-10 sm:h-11 sm:text-xl" />
          </Link>

          <nav aria-label={division === "events" ? "Main" : divisions[division].name} className="ml-[clamp(1.5rem,3vw,3.5rem)] hidden xl:block">
            <ul className="nav-group flex items-center">
              {links.map((item) =>
                item.href === "/services" ? (
                  <ServicesMenu key={item.href} control={control("services")} services={services} groups={groups} feature={servicesFeature} current={current(item.href)} />
                ) : (
                  <li key={item.href}>
                    {division === "events" ? (
                      <Link href={item.href} aria-current={current(item.href)} className="nav-link">
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className="nav-link">
                        {item.label}
                      </a>
                    )}
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-x-6">
            <nav aria-label="Grandlia divisions" className="hidden lg:block">
              <div className="nav-group flex items-center">
                <span aria-hidden className="hidden h-5 w-px bg-current opacity-20 xl:block" />
                <Link href="/" aria-current={division === "events" ? (pathname === "/" ? "page" : "true") : undefined} className="nav-link whitespace-nowrap">
                  Grandlia Events
                </Link>
                <DivisionMenu control={control("divisions")} division={division} tone={tone} media={divisionMedia} />
              </div>
            </nav>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="group -mr-2 flex h-11 items-center gap-3 px-2 xl:hidden"
            >
              {/* "Menu" in the navigation's own type, beside two rules that even out on hover. */}
              <span aria-hidden className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase">
                Menu
              </span>
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-(--nav-accent)" />
                <span className="h-px w-full origin-right scale-x-[0.67] bg-(--nav-accent) transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <dialog ref={menu} className="sheet" aria-label="Menu">
        <div className="menu-panel grid min-h-full md:grid-cols-[1fr_minmax(0,26rem)]">
          <div className="container-luxe flex min-h-dvh flex-col">
            <div className="flex h-20 shrink-0 items-center justify-between">
              <DivisionLockup division={division} className="h-10 text-xl sm:h-11" />
              <button
                type="button"
                onClick={closeSheet}
                aria-label="Close menu"
                className="-mr-1 flex size-11 items-center justify-center border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
              >
                <Close className="size-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-9 py-6">
              {/* The three divisions lead the menu. */}
              <nav aria-label="Grandlia divisions">
                <p className="eyebrow animate-rise">The Grandlia family</p>
                <ul className="mt-3 border-t border-ivory/10">
                  {divisionOrder.map((d, i) => {
                    const here = d === division;
                    return (
                      <li key={d} className="animate-rise border-b border-ivory/10" style={{ animationDelay: `${100 + i * 50}ms` }}>
                        <Link href={divisions[d].href} onClick={closeSheet} aria-current={here ? "true" : undefined} className="group flex min-h-11 items-center justify-between gap-4 py-3">
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "display block text-[clamp(1.5rem,min(6.5vw,4.2dvh),2.25rem)] leading-tight transition-colors",
                                here ? "text-gold" : "text-ivory group-hover:text-gold-light",
                              )}
                            >
                              {divisions[d].name}
                            </span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-mist">{divisions[d].line}</span>
                          </span>
                          {here ? (
                            <span className="shrink-0 text-[0.625rem] font-semibold tracking-[0.16em] text-gold uppercase">You are here</span>
                          ) : (
                            <ArrowRight className="size-4 shrink-0 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <nav aria-label="Menu" className="animate-rise" style={{ animationDelay: "280ms" }}>
                <p className="eyebrow">{division === "events" ? "Explore" : divisions[division].name}</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-6">
                  {menuLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeSheet}
                        aria-current={division === "events" ? current(item.href) : undefined}
                        className="flex min-h-11 w-fit items-center py-1 font-serif text-[1.625rem] leading-tight text-ivory transition-colors hover:text-gold-light aria-[current=page]:text-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {/* Every service, one tap away (native disclosure, no script). */}
                {division === "events" && (
                  <details className="group/svc mt-1">
                    <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-[0.9375rem] text-gold [&::-webkit-details-marker]:hidden">
                      All {services.length} services
                      <ChevronDown className="size-4 transition-transform duration-300 group-open/svc:rotate-180" />
                    </summary>
                    <ul className="grid grid-cols-2 gap-x-6 pb-4">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} onClick={closeSheet} className="flex min-h-11 items-center py-1 text-[0.9375rem] leading-snug text-ivory/80 transition-colors hover:text-gold-light">
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </nav>

              <Link href={actions[division].href} onClick={closeSheet} className="btn btn-gold w-full max-w-[22rem] animate-rise sm:w-auto sm:self-start" style={{ animationDelay: "330ms" }}>
                {actions[division].label} <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 border-t border-ivory/10 py-4 text-[0.9375rem] text-mist">
              <a href={site.phones[0].href} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <Phone className="size-4 text-gold" /> <span className="whitespace-nowrap">{site.phones[0].display}</span>
              </a>
              <a href={whatsappHref(hello[division])} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <WhatsApp className="size-4 text-gold" /> WhatsApp
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <Instagram className="size-4 text-gold" /> {site.instagram.handle}
              </a>
            </div>
          </div>
          <aside className="relative hidden overflow-hidden md:block">
            <Photo media={menuFeature} fill sizes="(min-width: 1920px) 22vw, 26rem" placeholder="empty" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 to-ink/10" />
            <IllustrativeTag media={menuFeature} className="top-5 bottom-auto left-6" />
            <div className="absolute inset-x-8 bottom-10">
              <p className="display text-[2.25rem] leading-tight">Every celebration starts with a conversation.</p>
              <Link href={contactHref()} onClick={closeSheet} className="btn btn-gold mt-8">
                Contact Grandlia <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </dialog>
    </HeaderShell>
  );
}

/**
 * "Weddings & Rentals": a menu of the two specialist divisions as picture cards (image, name, one line, an explicit
 * action). The trigger is marked current on either division; the card for the page you are on says so.
 */
function DivisionMenu({ control, division, tone, media }: { control: MenuControl; division: Division; tone: "light" | "dark"; media: Record<Specialist, Media> }) {
  const id = useId();
  const { root, trigger, rootProps, toggle, close } = useDropdown<HTMLDivElement, HTMLButtonElement>(control);
  const light = tone === "light";

  return (
    <div ref={root} {...rootProps} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={control.open}
        aria-controls={id}
        aria-current={division !== "events" ? "true" : undefined}
        onClick={toggle}
        className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap"
      >
        Weddings &amp; Rentals
        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-300", control.open && "rotate-180")} />
      </button>

      <div
        id={id}
        inert={!control.open}
        className={cn(
          "absolute top-full right-0 w-[min(40rem,calc(100vw-2.5rem))] pt-3 transition-[opacity,translate,visibility] duration-300 ease-luxe",
          control.open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul
          className={cn(
            "grid grid-cols-2 gap-6 border p-6",
            light ? "border-ink/10 bg-ivory text-ink shadow-[0_40px_80px_-36px_rgb(11_10_8/0.45)]" : "border-gold/20 bg-ink text-ivory shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)]",
          )}
        >
          {(["weddings", "rentals"] as const).map((d) => {
            const here = d === division;
            return (
              <li key={d}>
                <Link href={divisions[d].href} onClick={close} aria-current={here ? "true" : undefined} className="group block">
                  <span className="relative block aspect-[16/10] overflow-hidden bg-sand">
                    <Photo media={media[d]} alt="" fill sizes="(min-width: 1920px) 14vw, 19rem" placeholder="empty" className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105" />
                    <IllustrativeTag media={media[d]} className="top-2.5 bottom-auto left-2.5" />
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-3">
                    <span className={cn("font-serif text-[1.625rem] leading-tight transition-colors", light ? "group-hover:text-bronze" : "group-hover:text-gold-light")}>{divisions[d].name}</span>
                    {here && <span className={cn("shrink-0 text-[0.625rem] font-semibold tracking-[0.16em] uppercase", light ? "text-bronze" : "text-gold")}>You are here</span>}
                  </span>
                  <span className={cn("mt-2 block text-[0.875rem] leading-relaxed", light ? "text-stone" : "text-mist")}>{divisions[d].line}</span>
                  <span className={cn("mt-4 inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.16em] uppercase", light ? "text-bronze" : "text-gold-light")}>
                    {here ? `${divisions[d].label} home` : `Visit ${divisions[d].name}`}
                    <ArrowRight className="size-3.5 transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/**
 * Desktop "Services" item with a mega menu: opens on hover and on keyboard focus, and from its chevron button. The panel
 * sits inside the list item so it follows "Services" in the tab order, but is positioned against the navigation bar so
 * it is never clipped.
 */
function ServicesMenu({
  control,
  services,
  groups,
  feature,
  current,
}: {
  control: MenuControl;
  services: NavService[];
  groups: Props["groups"];
  feature: Media;
  current?: "page";
}) {
  const id = useId();
  const { root, trigger, rootProps, toggle, close } = useDropdown<HTMLLIElement, HTMLAnchorElement>(control, true);
  const { open } = control;

  return (
    <li ref={root} {...rootProps}>
      <span className="flex items-center gap-1">
        <Link ref={trigger} href="/services" aria-current={current} className="nav-link" onClick={close}>
          Services
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label="Show all services"
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggle}
          className="flex size-7 items-center justify-center opacity-75 transition hover:text-gold hover:opacity-100"
        >
          <ChevronDown className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </span>

      <div
        id={id}
        inert={!open}
        className={cn(
          "absolute top-full left-1/2 w-[min(76rem,calc(100vw-2rem))] -translate-x-1/2 pt-2 transition-[opacity,translate,visibility] duration-300 ease-luxe",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="grid gap-10 border border-gold/20 bg-ink p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] xl:grid-cols-[1fr_15rem] xl:p-10">
          <div>
            {/* Subgrid: every family heading shares one row, so the rules and the lists below them align even when a name wraps. */}
            <div className="grid grid-cols-4 grid-rows-[auto_1fr] gap-x-8">
              {groups.map((g) => (
                <div key={g.id} className="row-span-2 grid grid-rows-subgrid">
                  <Link
                    href={g.id === "weddings" ? divisions.weddings.href : `/services#${g.id}`}
                    onClick={close}
                    className="flex items-end border-b border-gold/25 pb-3 font-serif text-[1.375rem] leading-tight text-ivory transition-colors hover:text-gold-light"
                  >
                    {g.label}
                  </Link>
                  <ul className="mt-4 space-y-3.5">
                    {services
                      .filter((s) => s.group === g.id)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} onClick={close} className="group/item block">
                            <span className="block text-[0.9375rem] leading-snug text-ivory/90 transition-colors group-hover/item:text-gold-light">{s.title}</span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-mist">{s.tagline}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between gap-6 border-t border-ivory/10 pt-6">
              <p className="text-[0.9375rem] text-mist">Every occasion, designed from a blank page.</p>
              <div className="flex items-center gap-7">
                <Link href={contactHref()} onClick={close} className="link-line link-cta text-ivory">
                  Discuss your event
                </Link>
                <Link href="/services" onClick={close} className="btn btn-gold">
                  Explore all services <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="relative hidden overflow-hidden xl:block">
            <Photo media={feature} alt="" fill sizes="(min-width: 1920px) 12.5vw, 15rem" placeholder="empty" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/15 to-transparent" />
            <IllustrativeTag media={feature} className="top-3 bottom-auto left-3" />
            <p className="absolute inset-x-5 bottom-5 font-serif text-xl leading-snug text-ivory">Every occasion, its own world.</p>
          </div>
        </div>
      </div>
    </li>
  );
}
