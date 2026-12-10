import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ContactSection, { CtaBar } from "@/components/site/ContactSection";
import { Eyebrow, PulseLine } from "@/components/site/ui";
import {
  BUSINESS_ID,
  EMAIL,
  NAME,
  OBMOCJA,
  SITE_URL,
  TELEFON,
  TEL_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Kontakt | Električar Maribor in okolica | ${NAME}` },
  description:
    "Kontaktirajte El Janko Mont za elektro storitve v Mariboru in okolici. Pošljite povpraševanje za elektroinštalacije, prenove, omarice, razsvetljavo ali vzdrževanje.",
  alternates: { canonical: "/kontakt" },
};

export default function Kontakt() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${SITE_URL}/kontakt`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": BUSINESS_ID },
          }),
        }}
      />
      <SiteHeader active="/kontakt" ctaHref="#povprasevanje" />

      <main id="main">
        <section className="page-hero" aria-labelledby="kontakt-title">
          <div className="frame">
            <PulseLine className="line-art--hero" />
            <div
              className="wrap page-hero__inner"
              style={{ minHeight: "min(560px, 70svh)" }}
            >
              <div data-enter>
                <Eyebrow>Kontakt</Eyebrow>
                <h1 id="kontakt-title" className="h1">
                  Pokličite električarja v{" "}
                  <span className="serif">Mariboru</span>
                </h1>
              </div>
              <div className="page-hero__bottom" data-enter>
                <p>
                  Potrebujete električarja v Mariboru ali okolici? Pošljite
                  povpraševanje, pokličite ali nam napišite, kaj želite urediti.
                  Odgovorili vam bomo v najkrajšem možnem času.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div style={{ height: "var(--edge)" }} />

        <ContactSection
          id="obrazec"
          eyebrow="Povpraševanje"
          title={
            <>
              Kaj želite <span className="serif">urediti</span>?
            </>
          }
          text="Na kratko opišite, kaj potrebujete, in dodajte lokacijo izvedbe. Tako vam bomo lažje pripravili ustrezen odgovor."
          intro="Ime, telefon in nekaj besed o objektu so dovolj za prvi odgovor."
          note="Vaše podatke uporabimo izključno za odgovor na vaše povpraševanje."
        />

        <section
          id="obmocje"
          className="section"
          aria-labelledby="obmocje-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<MapPin size={14} strokeWidth={2.4} />}>
                  Lokacija
                </Eyebrow>
                <h2 id="obmocje-title" className="h2">
                  Kje <span className="serif">delujemo</span>?
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">
                  Pri povpraševanju nam sporočite lokacijo objekta, da lahko
                  lažje ocenimo izvedbo in se dogovorimo za naslednji korak.
                </p>
              </div>
            </div>
            <div className="card-grid card-grid--3">
              <a className="card" href={TEL_HREF}>
                <span className="card__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <h3 className="h3">{TELEFON}</h3>
                  <p>
                    Raje pokličete? Če se ne uspemo oglasiti, vas pokličemo
                    nazaj v najkrajšem možnem času.
                  </p>
                </div>
              </a>
              <a className="card" href={`mailto:${EMAIL}`}>
                <span className="card__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div>
                  <h3 className="h3">{EMAIL}</h3>
                  <p>
                    Napišite nam, kaj želite urediti, in dodajte fotografijo
                    obstoječega stanja, če jo imate.
                  </p>
                </div>
              </a>
              <article className="card">
                <span className="card__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <h3 className="h3">Maribor in okolica</h3>
                  <div className="chips">
                    {OBMOCJA.map((o) => (
                      <span key={o}>{o}</span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter ctaHref="#povprasevanje" />
      <CtaBar ctaHref="#povprasevanje" />
    </>
  );
}
