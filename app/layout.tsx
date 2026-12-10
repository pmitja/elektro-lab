import type { Metadata, Viewport } from "next";
import { instrumentSans, instrumentSerif, spaceGrotesk } from "@/lib/fonts";
import { NAME, SITE_URL, businessJsonLd, websiteJsonLd } from "@/lib/site";
import RouteScrollReset from "@/components/RouteScrollReset";
import SmoothScroll from "@/components/site/SmoothScroll";
import Reveal from "@/components/site/Reveal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Električar Maribor in okolica | ${NAME}`,
  description:
    "Zanesljive elektro storitve v Mariboru in okolici. Hišne in industrijske inštalacije, prenove, omarice, razsvetljava in vzdrževanje.",
  openGraph: {
    type: "website",
    locale: "sl_SI",
    siteName: NAME,
  },
};

export const viewport: Viewport = {
  themeColor: "#050d1f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sl"
     
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable}`}
    >
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([businessJsonLd, websiteJsonLd]),
          }}
        />
        <a className="skip-link" href="#main">
          Skoči na vsebino
        </a>
        <RouteScrollReset />
        <SmoothScroll />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
