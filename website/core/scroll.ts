// Window events the hero, smooth scroll and nav use to talk to each other.
export const SCROLL_EVENTS = {
  expand: "scrollexpand:expand", // ask the hero to open
  expanded: "scrollexpand:expanded", // the hero finished opening
  collapsed: "scrollexpand:collapsed", // the hero closed again
  goto: "vartha:goto", // smooth-scroll to the #anchor in event.detail
} as const;

/** Opens the hero (it holds scroll until open), then scrolls to an in-page anchor. */
export function goToSection(href: string) {
  window.dispatchEvent(new Event(SCROLL_EVENTS.expand));
  requestAnimationFrame(() => {
    if (document.documentElement.classList.contains("lenis")) {
      window.dispatchEvent(new CustomEvent(SCROLL_EVENTS.goto, { detail: href }));
    } else {
      document.querySelector(href)?.scrollIntoView();
    }
  });
}
