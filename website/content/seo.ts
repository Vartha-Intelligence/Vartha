import { LEGAL_PLACEHOLDERS, PAGE_SUMMARY } from "./legal";
import { MEDIA } from "./media";

// SEO data: the site, each page, and the facts used for structured data (JSON-LD).

export const SITE = {
  name: "Vartha",
  url: "https://vartha.tech",
  description:
    "Done-for-you business intelligence and automation for owner-run businesses: live dashboards, then the automations that fix what they show.",
  logo: MEDIA.icon,
  ogImage: { url: MEDIA.og, width: 1200, height: 630, alt: "A Vartha revenue dashboard with live numbers" },
};

export type Page = {
  path: string;
  title: string;
  description: string;
  /** false keeps the page out of search results and the sitemap. */
  indexable: boolean;
  /** Breadcrumb label. */
  name: string;
};

export const PAGES = {
  home: {
    path: "/",
    name: "Home",
    title: "Vartha | Business intelligence and automation, done for you",
    description:
      "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
    indexable: true,
  },
  privacy: {
    path: "/privacy",
    name: "Privacy",
    title: "Privacy policy | Vartha",
    description: PAGE_SUMMARY,
    // Unfinished legal text should not show up in search. Indexed once the placeholders are filled.
    indexable: LEGAL_PLACEHOLDERS.length === 0,
  },
} satisfies Record<string, Page>;

export const NOT_FOUND = {
  title: "Page not found | Vartha",
  description: "This page does not exist. Go back to the Vartha home page.",
};

