import Link from "next/link";
import type { ClientExperience } from "@/content/types";
import { media } from "@/content/media";
import { contactHref, site, whatsappHref } from "@/content/site";
import { getTestimonials } from "@/lib/cms";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, Phone, WhatsApp } from "./icons";
import { IllustrativeTag, Photo, SampleBadge, SectionIntro } from "./ui";

export function ContactCta({
  title = "Let us begin your story.",
  text = "Tell us what you are celebrating. We will listen first, then imagine something unmistakably yours.",
  eyebrow = "Plan Your Event",
  service,
}: {
  title?: string;
  text?: string;
  eyebrow?: string;
  /** Preselects the occasion on the contact form. */
  service?: string;
}) {
  return (
    <section data-contact-zone className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Photo media={media.chandelierCandles} alt="" fill quality={60} sizes="100vw" data-parallax className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,rgb(11_10_8/0.45),rgb(11_10_8/0.95))]" />
      </div>
      <div className="container-luxe section-md text-center">
        <p className="eyebrow flex items-center justify-center gap-4">
          <span aria-hidden className="h-px w-10 bg-gold/60" />
          {eyebrow}
          <span aria-hidden className="h-px w-10 bg-gold/60" />
        </p>
        <h2 data-reveal suppressHydrationWarning className="display mx-auto mt-7 max-w-4xl text-title-xl">
          {title}
        </h2>
        <p className="lead mx-auto mt-6 max-w-xl text-ivory/75">{text}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <Link href={contactHref(service)} className="btn btn-gold">
            Plan Your Event <ArrowRight className="size-4" />
          </Link>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-line link-cta text-ivory">
            <WhatsApp className="size-4 text-gold" /> WhatsApp
          </a>
          <a href={site.phones[0].href} className="link-line link-cta text-ivory">
            <Phone className="size-4 text-gold" /> {site.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Genuine client words only (no sample reviews): the section renders nothing until Grandlia publishes one. */
export async function Testimonials() {
  const items = (await getTestimonials()).filter((t) => !t.video && !t.demo);
  const [first, ...rest] = items;
  if (!first) return null;
  return (
    <section id="testimonials" className="section relative isolate scroll-mt-24 overflow-hidden bg-charcoal">
      <span aria-hidden className="absolute -top-24 left-[4vw] -z-10 font-serif text-[30rem] leading-none text-gold/[0.06] select-none">
        “
      </span>
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro eyebrow="In Their Words" title="What our clients remember." />
          <Link href="/testimonials" className="btn btn-sweep">
            All Testimonials
          </Link>
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure data-reveal suppressHydrationWarning className="lg:col-span-7">
            <blockquote className="font-serif text-title-md leading-tight font-light text-ivory/90 italic">“{first.quote}”</blockquote>
            <figcaption className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs tracking-[0.24em] uppercase">{first.name}</span>
              <span className="text-sm text-mist">{first.context}</span>
            </figcaption>
          </figure>
          {rest.length > 0 && (
            <div className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-5">
              {rest.map((t) => (
                <figure key={t.id} data-reveal suppressHydrationWarning className="py-8">
                  <blockquote className="font-serif text-2xl leading-snug text-ivory/85 italic">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-xs tracking-[0.24em] uppercase">{t.name}</span>
                    <span className="text-sm text-mist">{t.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Client brands as a photo-led grid on a light section: the event photograph, then the event category and location,
 * the brand and the event. A logo (only when the brand has supplied and approved one) sits on an ivory plate over the
 * photograph in its own colours; without one the brand's name, set in type, carries the card: no placeholder boxes.
 * Each card opens the related portfolio entry.
 */
export function BrandShowcase({ items, labels }: { items: ClientExperience[]; labels: Record<string, string> }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
      {items.map((c) => {
        const body = (
          <>
            <div className="relative aspect-[4/3] overflow-hidden bg-sand">
              {c.cover && (
                <Photo
                  media={c.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1920px) 25vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-[1.04]"
                />
              )}
              {c.logo && (
                <span className="absolute bottom-4 left-4 flex h-14 items-center rounded-sm bg-ivory/95 px-4 shadow-sm">
                  <Photo media={c.logo} alt={`${c.brand} logo`} sizes="10rem" className="h-8 w-auto max-w-[9rem] object-contain" />
                </span>
              )}
              <IllustrativeTag media={c.cover} className="top-4 bottom-auto left-4" />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="eyebrow text-bronze">
                  {labels[c.service]}
                  <span className="text-stone"> · {c.location}</span>
                </p>
                <h3 className="display mt-3 text-title-xs leading-tight transition-colors duration-500 group-hover:text-bronze">{c.brand}</h3>
                <p className="mt-1.5 text-stone">{c.eventTitle}</p>
                {c.status === "sample" && <SampleBadge className="mt-4 text-stone">Internal preview · not a confirmed client</SampleBadge>}
              </div>
              {c.portfolio && <ArrowUpRight className="mt-6 size-5 shrink-0 text-bronze transition-transform duration-700 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            </div>
          </>
        );
        return (
          <li key={c.id}>
            {c.portfolio ? (
              <Link href={`/portfolio/${c.portfolio}`} className="group block">
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}

export const steps = [
  { title: "Discover", text: "A conversation about you: the occasion, the guests and the feeling you want to leave behind." },
  { title: "Design", text: "Concept, mood, palette and layout, presented as a complete vision you can see before it is built." },
  { title: "Plan", text: "Suppliers, timelines, budgets and contingencies, managed by one team with one point of contact." },
  { title: "Produce", text: "On the day we direct every cue, so you can simply be a guest at your own celebration." },
];

export function Process({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-px bg-ink/15 md:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((s, i) => (
        <li key={s.title} data-reveal suppressHydrationWarning className="bg-ivory p-8 md:p-10">
          <span className="font-sans text-xs tracking-[0.24em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="display mt-6 text-4xl">{s.title}</h3>
          <p className="mt-4 leading-relaxed text-stone">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
