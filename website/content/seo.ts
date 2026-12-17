import type { Metadata } from "next";
import { PAGE_SUMMARY } from "./legal";

// Titles, descriptions and social tags for every route.

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://vartha.tech"),
  title: "Vartha | Business intelligence and automation, done for you",
  description:
    "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
  openGraph: {
    type: "website",
    siteName: "Vartha",
    title: "Vartha | Business intelligence and automation, done for you",
    description:
      "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
    images: [
      {
        url: "/media/vartha-demo-dashboard-poster.webp",
        width: 1920,
        height: 1080,
        alt: "Vartha dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vartha | Business intelligence and automation, done for you",
    description:
      "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
    images: [
      {
        url: "/media/vartha-demo-dashboard-poster.webp",
        width: 1920,
        height: 1080,
        alt: "Vartha dashboard",
      },
    ],
  },
};

export const homeMetadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export const privacyMetadata: Metadata = {
  title: "Privacy | Vartha",
  description: PAGE_SUMMARY,
  alternates: {
    canonical: "/privacy",
  },
  robots: { index: true, follow: true },
};
