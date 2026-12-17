import type { Metadata, MetadataRoute } from "next";
import { FAQ, NOT_FOUND, PAGES, SERVICES, SITE, type Page } from "@content";

// Turns the SEO data in content/ into Next metadata, robots.txt, sitemap.xml and JSON-LD.

const abs = (path: string) => new URL(path, SITE.url).toString();

/** Defaults every route inherits (set in the root layout). */
export function siteMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE.url),
    applicationName: SITE.name,
    icons: [{ url: SITE.logo, type: "image/svg+xml" }],
    openGraph: { type: "website", siteName: SITE.name, locale: "en_US", images: [SITE.ogImage] },
    twitter: { card: "summary_large_image", images: [SITE.ogImage] },
  };
}

/** Title, description, canonical, robots and social tags for one page. */
export function pageMetadata(page: Page): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: { index: page.indexable, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: page.path,
      title: page.title,
      description: page.description,
      images: [SITE.ogImage],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [SITE.ogImage] },
  };
}

export function notFoundMetadata(): Metadata {
  return { title: NOT_FOUND.title, description: NOT_FOUND.description, robots: { index: false, follow: true } };
}

export function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: abs("/sitemap.xml"), host: SITE.url };
}

export function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES)
    .filter((p) => p.indexable)
    .map((p) => ({ url: abs(p.path), changeFrequency: "monthly", priority: p.path === "/" ? 1 : 0.5 }));
}

const organization = () => ({
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: SITE.name,
  url: SITE.url,
  logo: abs(SITE.logo),
  description: SITE.description,
});

/** JSON-LD for the home page: organisation, website, services and FAQ. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      { "@type": "WebSite", "@id": abs("/#website"), url: SITE.url, name: SITE.name, publisher: { "@id": abs("/#organization") } },
      ...SERVICES.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.body,
        provider: { "@id": abs("/#organization") },
        serviceType: "Business automation",
      })),
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** JSON-LD for an inner page: the page itself plus its breadcrumb from home. */
export function pageJsonLd(page: Page) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": abs(page.path), url: abs(page.path), name: page.title, description: page.description, isPartOf: { "@id": abs("/#website") } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [PAGES.home, page].map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: abs(p.path) })),
      },
    ],
  };
}
