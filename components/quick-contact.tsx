import { WhatsApp } from "./icons";

/**
 * The one floating action, on every page of every division at every scroll position: WhatsApp as a dark disc with a
 * champagne ring (styles .wa-* in app/globals.css). Pointer devices get a "Let's Talk" label on hover and keyboard focus;
 * touch screens get the disc alone. Pure CSS: no observers, no state, no script.
 */
export function QuickContact({ href, label = "Let’s Talk" }: { href: string; label?: string }) {
  return (
    <aside aria-label="Quick contact" className="wa-float fixed z-30 print:hidden">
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
