// Every image and video the site shows. Imported files get content-hashed URLs
// under /_next/static/media, so the CDN can cache them forever.
import heroBg from "./media/hero-bg.webp";
import card1 from "./media/card-1-revenue.webp";
import card2 from "./media/card-2-leads.webp";
import card3 from "./media/card-3-alert.webp";
import card4 from "./media/card-4-automation.webp";
import card5 from "./media/card-5-reply.webp";
import card6 from "./media/card-6-home-screen.webp";
import dashboardPoster from "./media/vartha-demo-dashboard-poster.webp";
import dashboardWebm from "./media/vartha-demo-dashboard.webm";
import dashboardMp4 from "./media/vartha-demo-dashboard.mp4";
import dashboardWebmSmall from "./media/vartha-demo-dashboard-720p.webm";
import dashboardMp4Small from "./media/vartha-demo-dashboard-720p.mp4";
import automationPoster from "./media/vartha-demo-automation-poster.webp";
import automationWebm from "./media/vartha-demo-automation.webm";
import automationMp4 from "./media/vartha-demo-automation.mp4";
import automationWebmSmall from "./media/vartha-demo-automation-720p.webm";
import automationMp4Small from "./media/vartha-demo-automation-720p.mp4";
import og from "./media/og.jpg";
import icon from "./media/icon.svg";

/** The files one demo video needs: full size, 720p for phones, and a poster. */
export type VideoSources = { webm: string; mp4: string; webmSmall: string; mp4Small: string; poster: string };

export const MEDIA = {
  heroBg: heroBg.src,
  cards: [card1, card2, card3, card4, card5, card6].map((c) => c.src),
  dashboard: {
    webm: dashboardWebm,
    mp4: dashboardMp4,
    webmSmall: dashboardWebmSmall,
    mp4Small: dashboardMp4Small,
    poster: dashboardPoster.src,
  } satisfies VideoSources,
  automation: {
    webm: automationWebm,
    mp4: automationMp4,
    webmSmall: automationWebmSmall,
    mp4Small: automationMp4Small,
    poster: automationPoster.src,
  } satisfies VideoSources,
  og: og.src,
  icon: icon.src,
};
