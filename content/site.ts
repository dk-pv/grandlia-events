/*
 * Brand and contact details. Verified values come from the official
 * Instagram profile (@grandlia_events). Items marked TODO(client) need
 * confirmation from Grandlia before launch.
 */
export const site = {
  name: "Grandlia Events",
  shortName: "Grandlia",
  positioning: "Luxury Event Management · India & Worldwide",
  description:
    "Grandlia Events designs and produces corporate events, brand experiences, live entertainment, private celebrations and luxury weddings across India and worldwide.",
  /** From the official Instagram bio. */
  promise: "We are here to make your celebrations as beautiful as your dream.",
  phones: [
    { display: "+91 99463 85099", href: "tel:+919946385099" },
    { display: "+91 80890 86715", href: "tel:+918089086715" },
  ],
  /** TODO(client): confirm which number is on WhatsApp. */
  whatsapp: "919946385099",
  /** TODO(client): supply the official email address. Hidden from the UI while null. */
  email: null as string | null,
  instagram: { handle: "@grandlia_events", url: "https://www.instagram.com/grandlia_events/" },
  /** Business location, confirmed by Grandlia (2026-12-03). TODO(client): a street address, if the studio should be pinned exactly. */
  location: "Kottakkal, Malappuram, Kerala",
  address: { locality: "Kottakkal", district: "Malappuram", region: "Kerala", country: "India", countryCode: "IN" },
  /**
   * The map pin and the Google Maps links (Contact page): Kottakkal as Google geocodes it (its place ID keeps the links exact).
   * The interactive map needs NEXT_PUBLIC_GOOGLE_MAPS_API_KEY (Maps JavaScript API); without a working key the page shows the
   * address and the links instead.
   */
  map: { lat: 10.99897, lng: 75.99176, placeId: "ChIJQxKea6a0pzsReRJL-jFHrVc", query: "Kottakkal, Malappuram, Kerala, India" },
  serviceArea: "India & Worldwide",
  /**
   * Grandlia Rentals: a division with its own page, header theme and request form, opened in the same tab.
   * Change `url` here (e.g. to an official rentals domain, once supplied) and every link follows.
   * TODO(client): confirm the registered business name before any legal wording is published.
   */
  rentals: { name: "Grandlia Rentals", url: "/rentals", line: "An extension of the Grandlia experience.", venture: "A Grandlia venture" },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/*
 * The three Grandlia divisions. Events is the parent brand (the home page); Weddings and Rentals are specialist divisions.
 * TODO(client): confirm "Grandlia Weddings" as the division's name and supply its official logo (until then every division
 * shows the master Grandlia wordmark with its name set beside it; the logo is never redrawn).
 */
export type Division = "events" | "weddings" | "rentals";

export const divisions: Record<Division, { name: string; label: string; href: string; line: string }> = {
  events: { name: "Grandlia Events", label: "Events", href: "/", line: "Corporate events, brand experiences, live entertainment and private celebrations." },
  weddings: { name: "Grandlia Weddings", label: "Weddings", href: "/weddings", line: "Luxury and destination weddings, engagements and the celebrations before the vows." },
  rentals: { name: site.rentals.name, label: "Rentals", href: site.rentals.url, line: "Stages, furniture, décor and lighting for your own celebration." },
};

export const divisionOrder: Division[] = ["events", "weddings", "rentals"];

/** The division a path belongs to: its own section of the site, or Grandlia Events for everything else. */
export function divisionOf(path: string): Division {
  const under = (base: string) => path === base || path.startsWith(`${base}/`);
  return under("/weddings") ? "weddings" : under(site.rentals.url) ? "rentals" : "events";
}

/** Opening line of WhatsApp messages started from the Weddings pages. */
export const weddingsHello = "Hello Grandlia, I would like to talk about a wedding.";

/** Grandlia Events pages, for the desktop bar, the mobile menu and the footer. */
export const nav: { href: string; label: string }[] = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

/** Contact is the single destination for customer messages. A service preselects the occasion and lands on the form. */
export const contactHref = (service?: string) => (service ? `/contact?service=${service}#your-event` : "/contact");

/** Google Maps URLs (no API key needed): the place itself, and directions to it from wherever the visitor is. */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.map.query)}&query_place_id=${site.map.placeId}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.map.query)}&destination_place_id=${site.map.placeId}`;

export function whatsappHref(text = "Hello Grandlia, I would like to talk about an upcoming event.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
