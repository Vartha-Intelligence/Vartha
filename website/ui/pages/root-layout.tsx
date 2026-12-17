import type { ReactNode } from "react";
import { fontVariables } from "@content";
import "../styles/globals.css";

export function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
