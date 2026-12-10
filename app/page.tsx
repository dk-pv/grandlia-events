import type { Metadata } from "next";
import Link from "next/link";
import { type CSSProperties, ViewTransition } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { LoopVideo } from "@/components/loop-video";
import { BrandShowcase, ContactCta, steps, Testimonials } from "@/components/sections";
import { type IndexItem, ServiceIndex } from "@/components/service-index";
import { IllustrativeTag, Photo, SampleBadge } from "@/components/ui";
import { films, media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { contactHref, divisions, site } from "@/content/site";
import type { Media, PortfolioEvent } from "@/content/types";
import { getClientExperiences, getEvents, getServices } from "@/lib/cms";
import { cn, jsonLd, pageMeta } from "@/lib/utils";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Luxury Event Management, India & Worldwide",
    description: `${site.description} ${site.promise}`,
    path: "/",
  }),
  title: { absolute: "Grandlia Events · Extraordinary Events, Exceptional Experiences" },
};

/* Every image and film on this page is licensed illustrative stock (tagged on the page), never presented as Grandlia's work. */

/** Stagger for items in a group: each reveal starts a beat after the previous one. */
const delay = (i: number, step = 90) => ({ "--d": `${i * step}ms` }) as CSSProperties;

/** Hero entrance, timed after the brand intro when it plays (--intro, set on <html> while the intro runs). */
const after = (ms: number) => ({ animationDelay: `calc(var(--intro, 0s) + ${ms}ms)` });

/**
 * Signature services for the index: existing services only, each with its frame. The broader event business leads;
 * weddings are one entry (Grandlia Weddings, /weddings, is their dedicated home).
 */
const signature: { slug: string; media: Media }[] = [
  { slug: "corporate-events", media: media.conferenceAudience },
  { slug: "entertainment-events", media: media.stageBeams },
  { slug: "product-launches", media: media.launchHaze },
  { slug: "dj-nights", media: media.djBooth },
  { slug: "private-celebrations", media: media.tableGoldLamps },
  { slug: "luxury-weddings", media: media.receptionFloralCeiling },
];

/** Portfolio order on the home page: Grandlia's real (featured) events first, then these samples: gala and live music before a wedding. */
const showcaseOrder = ["a-gala-evening", "a-night-of-live-music", "after-dark", "garden-wedding-by-night"];

/** Three frames under the featured project: one row, varied widths, proportions and offsets (phones: one compact landscape frame each). */
const tiles = [
  { li: "md:col-span-6 lg:col-span-5", frame: "aspect-[16/11] md:aspect-[4/5]" },
  { li: "md:col-span-6 lg:col-span-4 lg:mt-20", frame: "aspect-[16/11] md:aspect-square" },
  { li: "md:col-span-6 lg:col-span-3 lg:mt-8", frame: "aspect-[16/11] md:aspect-[3/4]" },
];

/*
 * Gallery bento: two fixed-height rows on tablet and desktop (12 columns: 4+5+3, then 4+3+3+2), so the band stays the
 * same compact height whatever the photographs; phones get a two-column grid of fixed proportions.
 */
const gallery: { media: Media; caption: string; cell: string; film?: { src: string; media?: string }[] }[] = [
  { media: media.keynoteStage, caption: "The keynote moment", cell: "col-span-2 aspect-square md:col-span-4 md:row-span-2" },
  { media: media.venueTransformation, caption: "A hall, transformed", cell: "col-span-2 aspect-[16/10] md:col-span-5" },
  { media: media.sparklersPoster, caption: "Sparklers after dark", cell: "aspect-[3/4] md:col-span-3", film: films.sparklers },
  { media: media.brassCandelabra, caption: "A gala table, lit", cell: "aspect-[3/4] md:col-span-3" },
  { media: media.weddingHallFlorals, caption: "Florals in full bloom", cell: "aspect-[3/4] md:col-span-3" },
  { media: media.goldCandleholders, caption: "Candlelight on linen", cell: "aspect-[3/4] md:col-span-2" },
];

/** The specialist divisions, introduced in their own words (existing copy: the weddings family and Grandlia Rentals). */
const specialists = [
  { division: "weddings" as const, text: "Luxury and destination weddings, engagements, haldi and the celebrations before the vows, with a home of their own." },
  { division: "rentals" as const, text: `${site.rentals.line} Stages, furniture, décor and lighting, chosen with the same eye.` },
];

/** Grandlia's strengths, in its own positioning (PRODUCT.md, the brand promise and the service copy). No numbers or awards. */
const strengths = [
  { title: "One team, end to end", text: "Design, production and hospitality under one dedicated team, from the first conversation to the final farewell." },
  { title: "Designed from a blank page", text: "No templates. Every occasion is imagined around you, then produced in every detail." },
  { title: "Kerala roots, global reach", text: "A Kerala-based house that carries the same standard to destinations across India and worldwide." },
  { title: "One conversation away", text: "Speak to the team directly, by phone or WhatsApp, from the first question to the day itself." },
];

export default async function HomePage() {
  const [services, events, clients] = await Promise.all([getServices(), getEvents(), getClientExperiences()]);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const family = Object.fromEntries(eventGroups.map((g) => [g.id, g.label]));

  const index: IndexItem[] = signature.flatMap(({ slug, media: m }) => {
    const s = services.find((x) => x.slug === slug);
    return s ? [{ href: `/services/${s.slug}`, title: s.title, family: family[s.group], tagline: s.tagline, media: m }] : [];
  });

  const rank = (e: PortfolioEvent) => (e.featured ? -1 : showcaseOrder.includes(e.slug) ? showcaseOrder.indexOf(e.slug) : 99);
  const [lead, ...rest] = [...events].filter((e) => e.cover).sort((a, b) => rank(a) - rank(b)).slice(0, 4);
  const allSamples = [lead, ...rest].every((e) => e?.sample);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          logo: `${site.url}/icon.png`,
          description: site.description,
          telephone: site.phones[0].display,
          address: { "@type": "PostalAddress", addressLocality: site.address.locality, addressRegion: site.address.region, addressCountry: site.address.countryCode },
          areaServed: ["India", "Worldwide"],
          sameAs: [site.instagram.url],
        })}
      />

      {/* ── Cinematic hero: a warm film over its poster (the poster is the LCP image; the film starts once on screen) ── */}
      <section data-hero className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="hero-media absolute inset-0">
            <Photo media={media.heroReelPoster} alt="" fill preload quality={60} sizes="100vw" className="object-cover" />
            <LoopVideo sources={films.heroReel} className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-ink/20" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 via-45% to-ink/55" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_12%_88%,rgb(11_10_8/0.75),transparent_70%)]" />
        </div>

        {/*
         * The whole first screen fits the viewport, nav to CTAs, on real laptop screens (1366×768 less browser chrome) as
         * well as phones: the headline is sized by width and height (--text-hero), every gap scales with svh, and the top and
         * bottom padding clear the navigation bar and the family strip. From lg the composition splits: headline and tagline
         * bottom-left, description and actions bottom-right on the headline's baseline.
         */}
        <div className="container-luxe flex flex-1 flex-col justify-end pt-[calc(4.25rem+clamp(1.5rem,6svh,3rem))] pb-[calc(3.5rem+clamp(1.75rem,6svh,3.5rem))] lg:pt-[calc(4.75rem+clamp(1.5rem,5svh,3rem))] lg:pb-[calc(4rem+clamp(1.75rem,6svh,3.75rem))]">
          <div className="grid gap-y-[clamp(1.25rem,3.5svh,2rem)] lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <div className="lg:col-span-8">
              <p className="eyebrow flex animate-rise items-center gap-4" style={after(100)}>
                <span aria-hidden className="h-px w-8 shrink-0 bg-gold/70 md:w-12" />
                {site.positioning}
              </p>
              <h1 className="display mt-[clamp(0.875rem,3svh,1.75rem)] text-hero leading-[0.9] font-light tracking-[-0.02em]">
                <span className="line-mask">
                  <span style={after(200)}>Extraordinary</span>
                </span>
                <span className="line-mask">
                  <span className="pl-[0.55em] md:pl-[1.3em]" style={after(340)}>
                    Events.
                  </span>
                </span>
                <span
                  className="mt-[clamp(0.5rem,1.6svh,1rem)] block animate-rise text-[clamp(1.4rem,min(2.6vw,4.4svh),2.6rem)] leading-tight font-normal tracking-normal text-gold-light italic"
                  style={after(650)}
                >
                  Exceptional Experiences.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-1.5">
              <p className="lead max-w-xl animate-rise text-ivory/80 max-sm:text-[0.9375rem] max-sm:leading-relaxed" style={after(800)}>
                Corporate events, brand experiences, live entertainment, private celebrations and weddings, designed and produced by one team across India and worldwide.
              </p>
              <div className="mt-[clamp(1.25rem,3.5svh,2rem)] flex animate-rise flex-wrap items-center gap-x-8 gap-y-4" style={after(950)}>
                <Link href={contactHref()} className="btn btn-gold">
                  Plan Your Event <ArrowRight className="size-4" />
                </Link>
                <Link href="/services" className="link-line link-cta text-ivory">
                  Explore Services <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* The event families, and the disclosure for the film (kept clear of the floating WhatsApp button, which stays visible here). */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-luxe flex items-center justify-between gap-6 border-t border-ivory/12 py-5">
            {/* From lg: at tablet widths the four family names wrap. */}
            <ul className="hidden items-center gap-x-10 lg:flex">
              {eventGroups.map((g) => (
                <li key={g.id}>
                  <Link href={g.id === "weddings" ? divisions.weddings.href : `/services#${g.id}`} className="nav-link tap">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-4 text-[0.625rem] tracking-[0.18em] text-ivory/55 uppercase lg:mr-36">
              <span aria-hidden className="scroll-line hidden h-6 lg:block" />
              Illustrative film
            </p>
          </div>
        </div>
      </section>

      {/* ── 01 · The Grandlia experience: a short statement beside two frames, on ivory ── */}
      <section className="section-md bg-ivory text-ink">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-bronze">01 · The Grandlia Experience</p>
            <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
              The Art of <em className="text-bronze">Extraordinary</em> Experiences.
            </h2>
            <p data-reveal suppressHydrationWarning style={delay(1)} className="lead mt-7 max-w-md text-stone">
              We do not simply arrange events. We compose experiences, where vision meets precision and every detail is designed to be felt.
            </p>
            <p data-reveal suppressHydrationWarning style={delay(2)} className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-stone">
              Design, production and hospitality, under one dedicated team, so you are free to be fully present.
            </p>
            <Link href="/about" className="link-line link-cta mt-9 text-ink">
              Discover our story <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7 lg:pb-14">
            <figure data-unveil suppressHydrationWarning className="relative aspect-[5/6] overflow-hidden bg-sand lg:ml-auto lg:w-[80%]">
              <Photo media={media.palaceArches} fill sizes="(min-width: 1920px) 34vw, (min-width: 1024px) 38vw, 100vw" className="object-cover" />
              <IllustrativeTag media={media.palaceArches} className="top-4 right-4 bottom-auto left-auto" />
            </figure>
            <figure
              data-reveal suppressHydrationWarning
              style={delay(3)}
              className="relative -mt-20 aspect-[3/4] w-[42%] overflow-hidden border-[6px] border-ivory bg-sand sm:-mt-32 lg:absolute lg:bottom-0 lg:left-[2%] lg:mt-0 lg:w-[34%]"
            >
              <Photo media={media.chandelierCrystals} fill sizes="(min-width: 1024px) 16vw, 42vw" className="object-cover" />
              <IllustrativeTag media={media.chandelierCrystals} />
            </figure>
          </div>
        </div>
      </section>

      {/* ── 02 · Services: an editorial index, one frame that follows the pointer ── */}
      <section className="section-md bg-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">02 · Our Services</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                Every occasion, <em className="text-gold-light">its own world.</em>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.9375rem] leading-relaxed text-ivory/65">Twelve services in four families, each designed from a blank page, around you.</p>
              <Link href="/services" className="link-line link-cta mt-5 text-ivory">
                All services <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="mt-12 lg:mt-16">
            <ServiceIndex items={index} />
          </div>
        </div>
      </section>

      {/* ── 03 · Selected experiences: Grandlia's real events lead once published; until then, labelled concept entries ── */}
      {lead && (
        <section className="section-md bg-ivory text-ink">
          <div className="container-luxe">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow text-bronze">03 · Selected Experiences</p>
                <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                  Moments, <em className="text-bronze">composed.</em>
                </h2>
                {allSamples && (
                  <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-stone">
                    Concept entries with illustrative imagery, showing how Grandlia&rsquo;s own events will be presented. They are not past Grandlia events.
                  </p>
                )}
              </div>
              <Link href="/portfolio" className="link-line link-cta text-ink">
                View Portfolio <ArrowRight className="size-4" />
              </Link>
            </div>

            <Link
              href={`/portfolio/${lead.slug}`}
              data-unveil suppressHydrationWarning
              className="media-card relative mt-10 block aspect-[4/5] overflow-hidden bg-charcoal text-ivory sm:aspect-[16/9] lg:mt-14 lg:aspect-[21/9]"
            >
              <ViewTransition name={`event-${lead.slug}`} share="morph" default="none">
                <Photo media={lead.cover!} fill sizes="(min-width: 1920px) 80vw, 100vw" className="media-img object-cover" />
              </ViewTransition>
              <span aria-hidden className="media-veil absolute inset-0" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-transparent" />
              <IllustrativeTag media={lead.cover} className="top-5 right-5 bottom-auto left-auto" />
              <span className="absolute inset-x-0 bottom-0 grid gap-5 p-6 md:p-9 lg:grid-cols-12 lg:items-end lg:p-12">
                <span className="lg:col-span-7">
                  <span className="eyebrow block">
                    Featured · {labels[lead.service]} · {lead.location}
                  </span>
                  <span className="display mt-3 block text-title-lg">{lead.title}</span>
                </span>
                <span className="lg:col-span-4 lg:col-start-9">
                  <span className="block text-[0.9375rem] leading-relaxed text-ivory/80 max-md:hidden">{lead.summary}</span>
                  <span className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
                      {lead.sample ? "Explore the concept" : "Explore the event"}
                      <ArrowUpRight className="card-arrow size-4" />
                    </span>
                    {lead.sample && <SampleBadge className="text-ivory/70">Concept · sample entry</SampleBadge>}
                  </span>
                </span>
              </span>
            </Link>

            <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-12 lg:mt-14 lg:gap-x-8">
              {rest.map((e, i) => (
                <li key={e.slug} data-reveal suppressHydrationWarning style={delay(i, 120)} className={tiles[i].li}>
                  <Link href={`/portfolio/${e.slug}`} className="media-card group block">
                    <div className={cn("relative overflow-hidden bg-sand", tiles[i].frame)}>
                      <ViewTransition name={`event-${e.slug}`} share="morph" default="none">
                        <Photo media={e.cover!} fill sizes="(min-width: 1920px) 32vw, (min-width: 768px) 46vw, 100vw" className="media-img object-cover" />
                      </ViewTransition>
                      <span aria-hidden className="media-veil absolute inset-0" />
                      <IllustrativeTag media={e.cover} className="top-4 bottom-auto left-4" />
                      <span
                        aria-hidden
                        className="absolute bottom-4 left-4 translate-y-1.5 bg-ink/80 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-ivory uppercase opacity-0 transition duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                      >
                        {e.sample ? "View concept" : "View event"}
                      </span>
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-5">
                      <div>
                        <p className="eyebrow text-bronze">{labels[e.service]}</p>
                        <h3 className="display mt-2 text-title-xs transition-colors duration-500 group-hover:text-bronze">{e.title}</h3>
                        {e.sample && <SampleBadge className="mt-3 text-stone">Concept · sample entry</SampleBadge>}
                      </div>
                      <ArrowUpRight className="card-arrow mt-1 size-5 shrink-0 text-bronze" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── 04 · Creative approach: four movements along one drawn champagne line ── */}
      <section className="section-md bg-charcoal">
        <div className="container-luxe">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">04 · Our Creative Approach</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                From the first conversation <em className="text-gold-light">to the final farewell.</em>
              </h2>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-ivory/65 lg:col-span-4 lg:col-start-9">
              Planning, creative direction, coordination and execution, held together by one dedicated team.
            </p>
          </div>
          <div className="relative mt-12 lg:mt-16">
          <span aria-hidden data-draw suppressHydrationWarning className="absolute inset-x-0 top-0 hidden h-px bg-gold/45 lg:block" />
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal suppressHydrationWarning style={delay(i, 120)} className="relative border-t border-ivory/12 py-6 lg:border-0 lg:pt-10 lg:pb-0">
                <span aria-hidden className="absolute -top-[3px] left-0 hidden size-[7px] rounded-full bg-gold lg:block" />
                {/* Phones: numeral and title share a line; from lg the numeral stands above. */}
                <div className="flex items-baseline gap-4 lg:block">
                  <span className="font-serif text-[2rem] leading-none font-light text-gold/80 lg:text-[2.75rem]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display text-title-xs lg:mt-4">{s.title}</h3>
                </div>
                <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-ivory/65">{s.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* ── 05 · Gallery: a compact bento of settings and details, with two short films that play only on screen ── */}
      <section className="section-md bg-sand text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bronze">05 · Gallery</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                Light, texture, <em className="text-bronze">atmosphere.</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-stone">
              The settings and details we love to design. Illustrative imagery, shown until Grandlia&rsquo;s own photography is published.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-12 md:grid-rows-[repeat(2,clamp(12rem,18vw,18.5rem))] md:gap-4 lg:mt-14">
            {gallery.map((g, i) => (
              <li key={g.caption} data-reveal suppressHydrationWarning style={delay(i, 70)} className={cn("min-h-0", g.cell, "md:aspect-auto")}>
                <figure className="media-card group relative size-full overflow-hidden bg-ink/10">
                  <Photo media={g.media} alt={g.film ? "" : undefined} fill sizes="(min-width: 1920px) 30vw, (min-width: 768px) 34vw, 50vw" className="media-img object-cover" />
                  {g.film && <LoopVideo sources={g.film} className="media-img absolute inset-0 size-full object-cover" />}
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 lg:opacity-0 lg:group-hover:opacity-100" />
                  <IllustrativeTag media={g.media} label={g.film ? "Illustrative film" : undefined} className="top-3 bottom-auto left-3" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 font-serif text-lg leading-tight text-ivory italic transition duration-700 ease-luxe md:p-5 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {g.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 06 · Why Grandlia: the brand promise over a palace gallery, then its genuine strengths (no figures, no awards) ── */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Photo media={media.palaceColonnade} alt="" fill quality={60} sizes="100vw" data-parallax className="object-cover" />
          <div className="absolute inset-0 bg-ink/72" />
          <div className="absolute inset-0 bg-linear-to-b from-ink/30 via-ink/40 to-ink" />
        </div>
        <IllustrativeTag media={media.palaceColonnade} className="top-5 right-5 bottom-auto left-auto" />
        <div className="container-luxe section-md">
          <p className="eyebrow">06 · Why Grandlia</p>
          <figure className="mt-8 max-w-4xl">
            <blockquote data-reveal suppressHydrationWarning className="display text-title-lg font-light italic">
              &ldquo;{site.promise}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 text-sm text-mist">
              <span aria-hidden className="h-px w-10 bg-gold/60" /> The Grandlia promise
            </figcaption>
          </figure>
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {strengths.map((s, i) => (
              <li key={s.title} data-reveal suppressHydrationWarning style={delay(i, 110)} className="relative pt-7">
                <span aria-hidden data-draw suppressHydrationWarning style={delay(i, 110)} className="absolute inset-x-0 top-0 h-px bg-gold/45" />
                <h3 className="display text-title-xs">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/70">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 07 · Client testimonials: genuine reviews only; renders nothing until Grandlia publishes one ── */}
      <Testimonials />

      {/* Selected clients: appears only once Grandlia confirms a real client (no dedicated page, no samples). */}
      {clients.length > 0 && (
        <section className="section-md bg-ivory text-ink">
          <div className="container-luxe">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow text-bronze">Selected Clients &amp; Brand Experiences</p>
                <h2 className="display mt-6 text-title-lg">Brand moments, made to be remembered.</h2>
              </div>
              <p className="text-lg leading-relaxed text-stone lg:col-span-4 lg:col-start-9">Companies and brands Grandlia has organised events for, published with each client&rsquo;s approval.</p>
            </div>
            <div className="mt-14">
              <BrandShowcase items={clients} labels={labels} />
            </div>
          </div>
        </section>
      )}

      {/* The Grandlia family: the two specialist divisions, in the same tab like the navigation. */}
      <section aria-labelledby="family-title" className="bg-ivory text-ink">
        <div className="container-luxe py-14 md:py-16">
          <h2 id="family-title" className="eyebrow text-bronze">
            The Grandlia family
          </h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
            {specialists.map((d) => (
              <li key={d.division} className="flex flex-col items-start border-t border-ink/12 pt-8">
                <h3 className="display text-title-sm">{divisions[d.division].name}</h3>
                <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-stone">{d.text}</p>
                <Link href={divisions[d.division].href} className="btn btn-line-ink mt-7">
                  Visit {divisions[d.division].name} <ArrowRight className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 08 · Plan your event ── */}
      <ContactCta eyebrow="Plan Your Event" title="Let’s Create Something Extraordinary." />
    </>
  );
}
