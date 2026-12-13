import Link from "next/link";
import { site, whatsappHref } from "@/content/site";
import { getNav, getServices } from "@/lib/cms";
import { FamilyNav, FooterMark } from "./family-nav";
import { ChevronDown, Instagram, Phone, WhatsApp } from "./icons";

/**
 * Editorial footer for Grandlia Events and Grandlia Weddings: the Grandlia family (the three divisions), then one row with
 * the brand (the division's logo, brand line, the three direct channels), Explore, Services and Connect, then the legal
 * line. No call-to-action button: the closing contact band directly above is the page's final call to action.
 */
export async function Footer() {
  const [services, nav] = await Promise.all([getServices(), getNav()]);
  const heading = "eyebrow mb-4";
  // 44px-tall rows on touch screens; a tighter rhythm from the large breakpoint, where a pointer is precise.
  const link = "inline-flex min-h-11 items-center text-[0.9375rem] text-ivory/70 transition-colors duration-300 hover:text-gold-light lg:min-h-8";
  const serviceLinks = services.map((s) => (
    <li key={s.slug}>
      <Link href={`/services/${s.slug}`} className={`${link} leading-snug`}>
        {s.title}
      </Link>
    </li>
  ));
  const social =
    "flex size-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors duration-300 hover:border-gold hover:text-gold lg:size-10";

  return (
    <footer className="relative overflow-hidden bg-ink">
      <div aria-hidden data-draw suppressHydrationWarning className="hairline" />
      <div className="container-luxe pt-14 pb-8 lg:pt-16">
        <FamilyNav className="mb-12 lg:mb-14" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <FooterMark className="text-[1.1rem] md:text-[1.4rem]" />
            <p className="mt-5 max-w-sm font-serif text-[clamp(1.3rem,1.9vw,1.75rem)] leading-snug font-light text-ivory/85 italic">
              Extraordinary Events. <span className="text-gold-light">Exceptional Experiences.</span>
            </p>
            <ul className="mt-7 flex gap-3" aria-label="Grandlia on social media and messaging">
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagram.handle} (opens in a new tab)`} className={social}>
                  <Instagram className="size-[1.125rem]" />
                </a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" className={social}>
                  <WhatsApp className="size-[1.125rem]" />
                </a>
              </li>
              <li>
                <a href={site.phones[0].href} aria-label={`Call ${site.phones[0].display}`} className={social}>
                  <Phone className="size-[1.125rem]" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={heading}>Explore</h2>
            <ul>
              {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/*
           * Services. Phones: Explore and Connect side by side, then the twelve services folded into a native disclosure
           * (keeps the footer short; no script). Tablet and desktop: the open list in two columns.
           */}
          <details className="group/svc order-last col-span-2 border-t border-ivory/10 sm:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
              <span className="eyebrow">Services</span>
              <span className="flex items-center gap-2 text-[0.8125rem] text-mist">
                All {services.length}
                <ChevronDown className="size-4 text-gold transition-transform duration-300 group-open/svc:rotate-180" />
              </span>
            </summary>
            <ul className="grid grid-cols-2 gap-x-6 pb-4">{serviceLinks}</ul>
          </details>
          <div className="hidden min-w-0 sm:col-span-2 sm:block lg:col-span-4">
            <h2 className={heading}>Services</h2>
            <ul className="grid grid-cols-2 gap-x-6">{serviceLinks}</ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className={heading}>Connect</h2>
            <ul>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className={`${link} max-w-full whitespace-nowrap`}>
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                  Instagram
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={link}>
                    {site.email}
                  </a>
                </li>
              )}
              <li className="pt-3 text-[0.875rem] leading-relaxed text-mist">
                {site.location}
                <br />
                {site.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        {/* Right padding: the floating WhatsApp button rests over this corner at the foot of the page. */}
        <div className="mt-12 grid gap-4 border-t border-ivory/10 pt-6 pr-18 text-[0.8125rem] leading-relaxed text-mist md:pr-24 lg:mt-14 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <p>© 2026 Grandlia Events. All rights reserved.</p>
            <Link href="/privacy" className="tap link-line inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
              Privacy
            </Link>
            <Link href="/terms" className="tap link-line inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
              Terms
            </Link>
          </div>
          <p className="max-w-md lg:text-center">
            Photographs and films captioned &ldquo;Illustrative&rdquo;, and decorative backgrounds, are licensed stock shown for demonstration only, not Grandlia events.
          </p>
          <p className="lg:text-right">Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
