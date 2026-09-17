import type { Metadata } from "next";
import { Archivo, Newsreader } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: "Vartha | Business intelligence and automation, done for you",
  description:
    "Live dashboards for owner-run businesses, then the automations that fix what they show: missed calls, slow replies, old leads, reviews.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`}>
      <body className="bg-night font-sans text-cream antialiased">{children}</body>
    </html>
  );
}
