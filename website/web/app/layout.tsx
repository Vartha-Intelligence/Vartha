import type { Metadata } from "next";
import localFont from "next/font/local";
import { CookieSettings } from "@/components/ui/cookie-settings";
import "./globals.css";

// Self-hosted fonts (files from @fontsource). No request to Google at runtime.
const archivo = localFont({
  variable: "--font-archivo",
  display: "swap",
  src: [
    { path: "./fonts/archivo-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/archivo-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/archivo-latin-600-normal.woff2", weight: "600" },
  ],
});
const bricolage = localFont({
  variable: "--font-bricolage",
  display: "swap",
  src: [{ path: "./fonts/bricolage-grotesque-latin.woff2", weight: "200 800", style: "normal" }],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vartha.tech"),
  title: "Vartha | Business intelligence and automation, done for you",
  description:
    "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <CookieSettings />
      </body>
    </html>
  );
}
