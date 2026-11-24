import type { Metadata } from "next";
import "./globals.css";
import { FONT_LINKS, LAYOUT, SITE_META } from "@/data/data";

export const metadata: Metadata = SITE_META;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={LAYOUT.htmlLang} suppressHydrationWarning className={LAYOUT.htmlClass}>
      <head>
        {FONT_LINKS.map((link) => (
          <link key={link.href} {...link} />
        ))}
      </head>
      <body className={LAYOUT.bodyClass}>{children}</body>
    </html>
  );
}
