import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import { Footer, Header } from "@/components/chrome";
import { content } from "@/content";
import { siteConfig } from "@/site-config";
import "./globals.css";

const { copy } = content;

export const metadata: Metadata = {
  metadataBase: siteConfig.origin ? new URL(siteConfig.origin) : undefined,
  title: { default: `${copy.company} – Engineering, Software & Automation`, template: `%s | ${copy.company}` },
  description: copy.description,
  applicationName: copy.company,
  openGraph: {
    type: "website",
    locale: copy.ogLocale,
    siteName: copy.company,
    description: copy.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={copy.locale}>
      <body><Header />{children}<Footer /></body>
    </html>
  );
}
