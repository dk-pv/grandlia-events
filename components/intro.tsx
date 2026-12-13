import { DivisionLockup, lockupSrc } from "./ui";

/**
 * Runs during HTML parsing, before first paint (root layout <head>). Turns on reveal motion unless the visitor prefers
 * reduced motion, and decides the brand intro: first page of a browser session only, never on Rentals or Weddings (it plays the Grandlia Events logo).
 *
 * The intro waits for its logo, never for anything else: it starts loading the same file the page uses (one request,
 * already preloaded) and plays the sequence ("ready") as soon as that file is in. If the logo is not there within 0.7s,
 * or fails, the intro is skipped and the hero plays its own entrance, so the intro never shows without the logo and never
 * holds the page back. The attribute is cleared once the intro and the hero entrance that follows it have finished.
 */
export const preludeScript = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-motion","pending");if(sessionStorage.getItem("grandlia-intro")||/^\\/(rentals|weddings)(\\/|$)/.test(location.pathname))return;sessionStorage.setItem("grandlia-intro","1");d.setAttribute("data-intro","wait");var done=0,i=new Image();function skip(){if(!done){done=1;d.removeAttribute("data-intro")}}i.onload=function(){if(done)return;done=1;d.setAttribute("data-intro","ready");setTimeout(function(){d.removeAttribute("data-intro")},3800)};i.onerror=skip;i.src=${JSON.stringify(lockupSrc)};setTimeout(skip,700)}catch(e){}})()`;

/**
 * Brand intro: the official lockup on midnight black with a drawn champagne rule (styles in app/globals.css). Pure CSS
 * and hidden unless html[data-intro] is set, so it costs nothing after the first visit. Decorative: screen readers go
 * straight to the page, which is fully rendered underneath. A logo that fails to load leaves no broken-image icon (empty alt).
 */
export function Intro() {
  return (
    <div aria-hidden className="intro">
      <div className="intro-mark">
        <DivisionLockup division="events" preload className="intro-logo text-[1.4rem] sm:text-[1.6rem] md:text-[2rem]" />
        <span className="intro-line" />
      </div>
    </div>
  );
}
