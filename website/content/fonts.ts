import localFont from "next/font/local";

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

/** Class names that define the --font-* CSS variables. Put them on <html>. */
export const fontVariables = `${archivo.variable} ${bricolage.variable}`;
