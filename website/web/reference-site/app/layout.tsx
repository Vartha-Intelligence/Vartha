import type { Metadata } from "next";
import localFont from "next/font/local";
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
const newsreader = localFont({
  variable: "--font-newsreader",
  display: "swap",
  src: [
    { path: "./fonts/newsreader-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/newsreader-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "Vartha | Business intelligence and automation, done for you",
  description:
    "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
