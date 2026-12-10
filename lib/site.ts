import { SERVICE_NAV, serviceHref } from "@/lib/service-nav";

export const NAME = "El Janko Mont";
export const TELEFON = "040 536 395";
export const TEL_HREF = "tel:+38640536395";
export const EMAIL = "info@el-janko-mont.si";
export const NASLOV = "Maribor";
export const SITE_URL = "https://www.el-janko-mont.si";
export const TELEFON_INTL = "+38640536395";

export const OBMOCJA = [
  "Maribor",
  "Ruše",
  "Hoče",
  "Pesnica",
  "Duplek",
  "Lenart",
  "Slovenska Bistrica",
];

export const BUSINESS_ID = `${SITE_URL}/#business`;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ElectricalContractor",
  "@id": BUSINESS_ID,
  name: NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/el-janko-mont-stacked.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  telephone: TELEFON_INTL,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: NASLOV,
    addressCountry: "SI",
  },
  areaServed: OBMOCJA.map((name) => ({ "@type": "City", name })),
  knowsAbout: SERVICE_NAV.map((s) => s.label),
  // Ties the business to each service page, so AI engines see one entity
  // offering these services rather than separate unrelated pages.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Elektro storitve",
    itemListElement: SERVICE_NAV.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE_URL}${serviceHref(s.slug)}#service`,
        name: s.label,
        url: `${SITE_URL}${serviceHref(s.slug)}`,
      },
    })),
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: NAME,
  url: SITE_URL,
  inLanguage: "sl",
  publisher: { "@id": BUSINESS_ID },
};
