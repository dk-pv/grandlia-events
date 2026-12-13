# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Brand Architecture

Grandlia is one brand family with three divisions, in one Next.js application:

| Division | Route | Role | Character |
|---|---|---|---|
| **Grandlia Events** | `/` and every other route | The parent brand and primary business: event design and production of every kind. | Dark, cinematic, champagne gold. |
| **Grandlia Weddings** | `/weddings` | The specialist wedding division. | Warm ivory, champagne, editorial and romantic. |
| **Grandlia Rentals** | `/rentals` | The event-rentals division (a Grandlia venture). | Light, clean, product-led. |

One shared header (`components/header.tsx`) serves all three: logo on the left, the division's own links, then the three divisions as plain text links after a thin divider: **Grandlia Events** (`/`), **Weddings** (`/weddings`) and **Rentals** (`/rentals`). The current one carries the gold underline; no dropdown. Below 1024px they lead the full-screen menu. Every footer carries "The Grandlia family" with all three. `divisionOf(path)` in `content/site.ts` decides the division; `data-division` on the header picks its palette.

## Users

**Grandlia Events (the brand as a whole).** Companies and brands hosting conferences, dealer meets, award nights, galas, product launches and car reveals; hosts of live entertainment (concerts, Malayalam music shows, DJ nights, artist appearances); and hosts of private celebrations (birthdays, anniversaries, private parties, surprises). Weddings are one of the event categories Grandlia produces.

**Grandlia Weddings.** Couples and their families planning a wedding, in Kerala or at a destination in India or abroad, together with the events around it (engagement, haldi, mehendi, sangeet, welcome dinners). A high-value, once-in-a-lifetime decision usually made with relatives; they need to trust the team before they enquire.

**Grandlia Rentals.** Visitors planning their own event who need pieces: stages, furniture, décor and lighting.

## Product Purpose

The public website of Grandlia, a Kerala-based luxury event house. Grandlia Events presents twelve services in four families (Corporate & Brand; Entertainment & Live; Celebrations; Weddings), proves the work through previous events, testimonials and the journal, and turns a visitor into a conversation with the team. Grandlia Weddings gives the five wedding services a dedicated home. Grandlia Rentals takes rental requests.

Success is a qualified enquiry: the short contact form (name, international phone number, occasion) reviewed and handed to WhatsApp, a call, or a WhatsApp message. Weddings use the same contact form with the wedding preselected (`/contact?service=…#your-event`). Rentals has its own request form, also handed to WhatsApp.

## Positioning

- Grandlia Events: extraordinary events, exceptional experiences, from corporate and brand events to live entertainment, private celebrations and weddings.
- One team, end to end: design, production and hospitality under one dedicated team, from the first conversation to the final farewell.
- Kerala roots, global reach: a Kerala-based house that carries the same standard to destinations across India and worldwide.
- Grandlia Weddings: weddings composed in every detail, from the first ring to the final farewell.
- Grandlia Rentals: every detail, beautifully arranged; an extension of the Grandlia experience.

## Operating Context

- Enquiries leave the site through WhatsApp (pre-written message after the visitor reviews their details) or a phone call. Nothing is submitted to or stored by the website yet.
- Instagram (@grandlia_events) is the brand's established channel; the official bio supplies the brand promise.
- Content lives in typed files under `content/` and reaches pages only through `lib/cms.ts`, which is written to become API calls for a future admin.
- The site is at client-trial (staging) stage: `robots.txt` blocks indexing until `NEXT_PUBLIC_SITE_URL` is set and `ALLOW_INDEXING=true`.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS 4 (CSS-first tokens in `app/globals.css`), TypeScript. Frontend only: no backend, database, login or admin. Per `AGENTS.md`, read the bundled Next.js docs before writing Next-specific code.
- Routes: home (Grandlia Events), about, services index and 12 service pages (the five wedding services keep their `/services/[slug]` URLs), portfolio index and 10 event pages, testimonials, journal and 6 articles, contact (with `?service=` preselection), weddings (Grandlia Weddings landing page), rentals, privacy, terms, branded 404. `/enquire` redirects to `/contact`.
- Terminology: "Grandlia Events" (the parent brand and event house), "Grandlia Weddings" (the wedding division), "Grandlia Rentals" (the rentals division), "the Grandlia family" (all three), "service families", "Previous Events" (the portfolio).
- Open facts awaiting Grandlia (`TODO(client)` in `content/`): which number is on WhatsApp, official email, studio address, registered business name for Rentals, the "Grandlia Weddings" name and its official logo, approved legal text.

## Brand Commitments

- Names: Grandlia Events; Grandlia Weddings; Grandlia Rentals. Logos in `public/brand/`, extracted from the supplied artwork (originals in `assets/brand-source/`): the Grandlia Events lockup (gold), the Grandlia Rentals lockup (black, plus a light version), the master "Rentals & Events" lockup and the wordmark. **No official Grandlia Weddings logo exists yet**: until Grandlia supplies one, the genuine wordmark carries a typographic "Weddings" label (`DivisionLockup` in `components/ui.tsx`). The logo is never redrawn.
- Brand promise (official Instagram bio): "We are here to make your celebrations as beautiful as your dream." Positioning line: "Luxury Event Management · India & Worldwide."
- Redesign mandate (stated by the owner, December 2026): a full redesign of every route as a luxury editorial event-agency site, built on the real brand (name, logo, brand promise). Changes to core brand colours or typography must be documented and justified. Documented change (owner's brief, 9 December 2026, after the client rejected the previous design as too template-like): the official palette is now Midnight Black #0B0A08, Deep Charcoal #171512, Champagne Gold #C6A56B, Soft Gold #D8C49A, Warm Ivory #F5F0E7 and Muted Grey #A8A39A (tokens in `app/globals.css`; `bronze` #7A5E2E is champagne deepened for AA text on ivory; `paper` #FBF9F5 is the brighter ground of Grandlia Rentals), and the type pairing is Cormorant Garamond (display) with Manrope (text), replacing Gilda Display and Jost. Routes, forms, WhatsApp and phone links, SEO metadata and structured data are preserved.
- Three-division structure (owner's brief, 10 December 2026): Events remains the primary brand experience and must read as a complete event-management company; weddings stay one of its categories but no longer lead it (services, families, portfolio samples and home imagery list corporate, live and celebrations first). Weddings and Rentals each have their own visual character within the shared typography, colours, buttons, motion and navigation.
- Visual direction (chosen December 2026, after three direction rounds): the cinematic luxury event-agency standard executed at top craft. Photography leads and the design recedes; no concept metaphors (house, programme, invitation, film credits were all declined). The craft bar is Shaadi Squad, Colin Cowie Lifestyle and Aman: references for quality, not designs to copy.
- Copy: may be rewritten or tightened in Grandlia's voice to suit new layouts, without adding facts, numbers, services or claims. The brand promise and service names stay as they are.
- Media policy (`README.md`): the existing licensed stock may stay as stand-ins, tagged and disclosed as illustrative, until Grandlia supplies its own photography; images are never upscaled beyond their native size; no religious iconography as general event imagery. The Events hero film (currently a wedding-reception reel) is to be replaced in a separate, approved media phase.
- Sample content (10 sample events, 3 sample testimonials, 6 demo articles, 8 illustrative rental pieces) is labelled and kept out of search until real material replaces it; it may be used in development to build and test layouts.

## Evidence on Hand

In the repository today:

- Grandlia's own photography: four 480×640 photos of the brand unveiling (`public/media/grandlia/`), told only on the About page.
- Real contact channels: +91 99463 85099, +91 80890 86715, WhatsApp, Instagram @grandlia_events. Business location: Kottakkal, Malappuram, Kerala.

Confirmed to exist but not yet supplied to the repository: more of Grandlia's own event photography, genuine client testimonials (to be published with permission), real past events for the portfolio, and real rental inventory.

Placeholders that must never be presented as real: 10 sample portfolio events, 3 sample testimonials, 6 demo journal articles, 8 illustrative rental pieces, and the licensed stock photographs and films in `public/media/illustrative/` (credited in `credits.json`). Not yet available and not to be invented: email, street address, founder and team details, client brand names or logos, numbers or credentials, prices, rental stock or availability.

## Product Principles

1. Proof over promise: real work, real people and real reviews carry the sale; samples and stock stay labelled until Grandlia's own replace them.
2. Events first, every occasion served: Grandlia Events is the primary brand and presents the full range of events; each division serves its own audience to the same standard, and weddings have a dedicated home in Grandlia Weddings.
3. Always one conversation away: every page leads to a human conversation with the team.
4. Honest absence over filler: where real content does not exist yet, a page says less rather than showing invented material.
5. One family: the three divisions look distinct but behave the same, and each is always one step from the others.

## Accessibility & Inclusion

No formal standard has been confirmed. The current build already targets WCAG AA contrast in its colour tokens, keeps a skip link, visible focus and keyboard-reachable menus, and honours reduced-motion settings; future work should not regress these.
