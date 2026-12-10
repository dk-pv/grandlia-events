import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Phone, WhatsApp } from "@/components/icons";
import { LoopVideo } from "@/components/loop-video";
import { IllustrativeTag, Photo } from "@/components/ui";
import { films, media } from "@/content/media";
import { contactHref, divisions, site, weddingsHello, whatsappHref } from "@/content/site";
import type { Media } from "@/content/types";
import { getServices } from "@/lib/cms";
import { cn, pageMeta } from "@/lib/utils";

/*
 * Grandlia Weddings: the division's landing page. Ivory grounds, champagne and bronze accents, Cormorant headings, soft
 * reveals. It introduces the five existing wedding services (their own pages stay at /services/[slug]) in their own words,
 * shows licensed illustrative wedding imagery (tagged on the page), and leads to the contact form with the wedding
 * preselected. No new services, figures or claims: every line comes from Grandlia's existing copy.
 */

const name = divisions.weddings.name;
const title = `${name} · Luxury & Destination Weddings`;
const base = pageMeta({
  title: name,
  description: `${name} designs luxury and destination weddings, engagements, haldi and pre-wedding celebrations across India and worldwide.`,
  path: "/weddings",
});
export const metadata: Metadata = {
  ...base,
  title: { absolute: title },
  openGraph: { ...base.openGraph, title, siteName: name },
  twitter: { ...base.twitter, title },
};

/** Stagger for items in a group: each reveal starts a beat after the previous one. */
const delay = (i: number, step = 90) => ({ "--d": `${i * step}ms` }) as CSSProperties;

/** Card frames: the larger, newer photographs where a service's own cover is smaller than the card. */
const frames: Record<string, Media> = {
  "luxury-weddings": media.receptionFloralCeiling,
  "destination-weddings": media.gardenFloralArch,
};

/** Two wide cards, then three tall ones. */
const cards = [
  { li: "lg:col-span-6", frame: "aspect-[16/10]" },
  { li: "lg:col-span-6", frame: "aspect-[16/10]" },
  { li: "sm:col-span-1 lg:col-span-4", frame: "aspect-[4/5]" },
  { li: "sm:col-span-1 lg:col-span-4", frame: "aspect-[4/5]" },
  { li: "sm:col-span-2 lg:col-span-4", frame: "aspect-[16/10] lg:aspect-[4/5]" },
];

/* Gallery bento (the home page's proportions): two fixed-height rows on tablet and desktop, two columns on phones. */
const gallery: { media: Media; caption: string; cell: string; film?: { src: string; media?: string }[] }[] = [
  { media: media.palaceEntrance, caption: "A palace welcome", cell: "col-span-2 aspect-square md:col-span-4 md:row-span-2" },
  { media: media.weddingHallFlorals, caption: "Florals in full bloom", cell: "col-span-2 aspect-[16/10] md:col-span-5" },
  { media: media.bridalBouquetPoster, caption: "The bridal moment", cell: "aspect-[3/4] md:col-span-3", film: films.bridalBouquet },
  { media: media.receptionGoldDecor, caption: "Gold and white, by candlelight", cell: "aspect-[3/4] md:col-span-3" },
  { media: media.floralStageOutdoor, caption: "An open-air stage", cell: "aspect-[3/4] md:col-span-3" },
  { media: media.receptionChandeliers, caption: "Chandeliers and a living wall", cell: "aspect-[3/4] md:col-span-2" },
];

export default async function WeddingsPage() {
  const weddings = (await getServices()).filter((s) => s.group === "weddings");
  const lead = weddings.find((s) => s.slug === "luxury-weddings") ?? weddings[0];
  const planHref = contactHref(lead?.slug);

  return (
    <>
      {/* ── Hero: the promise on ivory beside an arched frame (no film here: the motion stays soft) ── */}
      <section data-hero className="relative isolate overflow-hidden bg-ivory text-ink">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_90%_10%,rgb(198_165_107/0.16),transparent_70%)]" />
        <div className="container-luxe grid items-center gap-12 pt-32 pb-16 md:pt-36 lg:min-h-svh lg:grid-cols-12 lg:gap-10 lg:pt-28 lg:pb-14">
          <div className="lg:col-span-6">
            <p className="eyebrow flex animate-rise items-center gap-4 text-bronze">
              <span aria-hidden className="h-px w-10 bg-bronze/60" />
              {name}
            </p>
            <h1 className="display mt-7 text-display-1 leading-[0.95] font-light">
              <span className="block animate-rise [animation-delay:120ms]">Your wedding,</span>
              <span className="block animate-rise pb-[0.08em] text-bronze italic [animation-delay:240ms]">composed in every detail.</span>
            </h1>
            <p className="lead mt-8 max-w-xl animate-rise text-stone [animation-delay:360ms]">
              Luxury and destination weddings, engagements, haldi and the celebrations before the vows, designed and produced by one
              dedicated team across {site.serviceArea}.
            </p>
            <div className="mt-10 flex animate-rise flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:480ms]">
              <Link href={planHref} className="btn btn-ink">
                Plan Your Wedding <ArrowRight className="size-4" />
              </Link>
              <a href="#services" className="link-line link-cta text-ink">
                Wedding services <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-6 lg:pl-6">
            <figure className="relative ml-auto aspect-[4/5] w-[88%] animate-fade overflow-hidden rounded-t-[16rem] bg-sand sm:w-[70%] lg:aspect-auto lg:h-[min(42rem,76svh)] lg:w-[78%]">
              <Photo media={media.receptionWhiteGold} fill preload sizes="(min-width: 1024px) 36vw, 70vw" className="object-cover" />
              <IllustrativeTag media={media.receptionWhiteGold} className="right-4 bottom-4 left-auto" />
            </figure>
            <figure
              data-reveal
              suppressHydrationWarning
              style={delay(3)}
              className="absolute bottom-6 left-0 aspect-[3/4] w-[36%] overflow-hidden border-[6px] border-ivory bg-sand sm:w-[30%] lg:-bottom-4 lg:w-[34%]"
            >
              <Photo media={media.tableOrchids} fill sizes="(min-width: 1024px) 14vw, 32vw" className="object-cover" />
              <IllustrativeTag media={media.tableOrchids} />
            </figure>
          </div>
        </div>
      </section>

      {/* ── 01 · The Grandlia wedding: the brand promise and the way a wedding is designed ── */}
      <section className="section-md bg-sand text-ink">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="relative order-last lg:order-first lg:col-span-6 lg:pb-14">
            <figure data-unveil suppressHydrationWarning className="relative aspect-[5/6] overflow-hidden bg-ivory lg:w-[80%]">
              <Photo media={media.ballroomChandeliers} fill sizes="(min-width: 1920px) 34vw, (min-width: 1024px) 38vw, 100vw" className="object-cover" />
              <IllustrativeTag media={media.ballroomChandeliers} className="top-4 right-4 bottom-auto left-auto" />
            </figure>
            <figure
              data-reveal
              suppressHydrationWarning
              style={delay(2)}
              className="relative -mt-20 ml-auto aspect-[3/4] w-[42%] overflow-hidden border-[6px] border-sand bg-ivory sm:-mt-32 lg:absolute lg:right-[2%] lg:bottom-0 lg:mt-0 lg:w-[34%]"
            >
              <Photo media={media.tableCandlelight} fill sizes="(min-width: 1024px) 16vw, 42vw" className="object-cover" />
              <IllustrativeTag media={media.tableCandlelight} />
            </figure>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-bronze">01 · The Grandlia Wedding</p>
            <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
              Celebrations as beautiful <em className="text-bronze">as your dream.</em>
            </h2>
            {lead && (
              <p data-reveal suppressHydrationWarning style={delay(1)} className="lead mt-7 text-stone">
                {lead.description}
              </p>
            )}
            <figure data-reveal suppressHydrationWarning style={delay(2)} className="mt-9 border-l border-bronze/40 pl-5">
              <blockquote className="font-serif text-2xl leading-snug text-ink italic">&ldquo;{site.promise}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-stone">The Grandlia promise</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 02 · The wedding services: the five existing services, each with its own page and its own enquiry ── */}
      <section id="services" className="section-md scroll-mt-16 bg-ivory text-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-bronze">02 · Wedding Services</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                Every chapter, <em className="text-bronze">its own world.</em>
              </h2>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-stone lg:col-span-4 lg:col-start-9">
              {weddings.length} wedding services, from the first ring to the final farewell, each designed from a blank page around you.
            </p>
          </div>

          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-8">
            {weddings.map((s, i) => {
              const frame = frames[s.slug] ?? s.cover;
              const card = cards[i] ?? cards[2];
              return (
                <li key={s.slug} data-reveal suppressHydrationWarning style={delay(i % 3, 110)} className={cn("flex flex-col", i < 2 && "sm:col-span-2 md:col-span-1", card.li)}>
                  <Link href={`/services/${s.slug}`} tabIndex={-1} aria-hidden className="media-card block">
                    <div className={cn("relative overflow-hidden bg-sand", card.frame)}>
                      <Photo media={frame} fill sizes={i < 2 ? "(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"} className="media-img object-cover" />
                      <IllustrativeTag media={frame} className="top-3 bottom-auto left-3" />
                    </div>
                  </Link>
                  <h3 className="display mt-6 text-title-sm">
                    <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bronze">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2 font-serif text-xl text-bronze italic">{s.tagline}</p>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-stone">{s.idealFor}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                    <Link href={`/services/${s.slug}`} className="link-line link-cta text-ink">
                      Discover<span className="sr-only"> {s.title}</span> <ArrowRight className="size-4" />
                    </Link>
                    <Link href={contactHref(s.slug)} className="link-line text-[0.9375rem] text-stone hover:text-bronze">
                      Enquire<span className="sr-only"> about {s.title}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-16 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-8 text-[0.9375rem] text-stone">
            Stages, furniture and décor for the day are also available from {divisions.rentals.name}.
            <Link href={divisions.rentals.href} className="link-line inline-flex items-center gap-2 text-ink hover:text-bronze">
              Visit {divisions.rentals.name} <ArrowRight className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* ── 03 · Selected imagery: settings and details, with one short film that plays only on screen ── */}
      <section id="gallery" className="section-md scroll-mt-16 bg-sand text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bronze">03 · Selected Imagery</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                Florals, light <em className="text-bronze">and every detail between.</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-stone">
              The settings we love to design. Illustrative imagery, shown until Grandlia&rsquo;s own wedding photography is published.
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

      {/* ── 04 · The wedding experience: the signature moments of a Grandlia wedding, beside an arched frame ── */}
      {lead && (
        <section id="experience" className="section-md scroll-mt-16 bg-ivory text-ink">
          <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <figure data-unveil suppressHydrationWarning className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] bg-sand lg:col-span-5">
              <Photo media={media.venuePalaceHall} fill sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover" />
              <IllustrativeTag media={media.venuePalaceHall} className="right-4 bottom-4 left-auto" />
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-bronze">04 · The Wedding Experience</p>
              <h2 data-reveal suppressHydrationWarning className="display mt-6 text-title-lg">
                From the first walk-through <em className="text-bronze">to the final farewell.</em>
              </h2>
              <ol className="mt-10">
                {lead.moments.map((m, i) => (
                  <li key={m.title} data-reveal suppressHydrationWarning style={delay(i, 120)} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/10 py-7 sm:grid-cols-[4rem_1fr]">
                    <span className="font-serif text-[2rem] leading-none font-light text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="display text-title-xs">{m.title}</h3>
                      <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-stone">{m.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-6 text-[0.875rem] text-stone">
                {lead.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span aria-hidden className="size-1 rounded-full bg-bronze" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── Grandlia Events: the parent division, for everything beyond the wedding ── */}
      <section aria-labelledby="events-title" className="border-t border-ink/10 bg-sand text-ink">
        <div className="container-luxe flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <p className="eyebrow text-bronze">{divisions.events.name}</p>
            <h2 id="events-title" className="display mt-3 text-title-sm">
              Beyond the wedding day. <em className="text-bronze">Every occasion, its own world.</em>
            </h2>
            <p className="mt-2 max-w-xl text-[0.9375rem] text-stone">{divisions.events.line}</p>
          </div>
          <Link href={divisions.events.href} className="btn btn-line-ink shrink-0">
            Explore {divisions.events.name} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* ── 05 · Wedding enquiry: the closing band (the floating WhatsApp button steps aside here) ── */}
      <section id="enquire" data-contact-zone className="relative isolate scroll-mt-16 overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Photo media={media.chandelierCandles} alt="" fill quality={60} sizes="100vw" data-parallax className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,rgb(11_10_8/0.45),rgb(11_10_8/0.95))]" />
        </div>
        <div className="container-luxe section-md text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold/60" />
            Plan Your Wedding
            <span aria-hidden className="h-px w-10 bg-gold/60" />
          </p>
          <h2 data-reveal suppressHydrationWarning className="display mx-auto mt-7 max-w-4xl text-title-xl">
            Let us begin <em className="text-gold-light">your story.</em>
          </h2>
          <p className="lead mx-auto mt-6 max-w-xl text-ivory/75">
            Tell us what you are celebrating. We will listen first, then imagine something unmistakably yours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            <Link href={planHref} className="btn btn-gold">
              Plan Your Wedding <ArrowRight className="size-4" />
            </Link>
            <a href={whatsappHref(weddingsHello)} target="_blank" rel="noopener noreferrer" className="link-line link-cta text-ivory">
              <WhatsApp className="size-4 text-gold" /> WhatsApp
            </a>
            <a href={site.phones[0].href} className="link-line link-cta text-ivory">
              <Phone className="size-4 text-gold" /> {site.phones[0].display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
