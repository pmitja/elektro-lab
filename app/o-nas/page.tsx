import type { Metadata } from "next";
import { Handshake, MessageSquareText, Ruler, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { CtaBar } from "@/components/site/ContactSection";
import { Btn, Eyebrow, Photo, PulseLine } from "@/components/site/ui";
import { WordReveal } from "@/components/site/motion";
import { BUSINESS_ID, NAME, SITE_URL } from "@/lib/site";
import { PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: { absolute: `O nas | Električar Maribor in okolica | ${NAME}` },
  description:
    "Spoznajte El Janko Mont, elektro podjetje za zanesljive elektro storitve v Mariboru in okolici. Strokovna izvedba, jasna komunikacija in varne rešitve.",
  alternates: { canonical: "/o-nas" },
};

const VREDNOTE = [
  {
    naslov: "Varnost",
    tekst:
      "Elektro dela morajo biti izvedena tako, da omogočajo varno uporabo prostora.",
    Icon: ShieldCheck,
  },
  {
    naslov: "Natančnost",
    tekst:
      "Urejena izvedba, preglednost in tehnična pravilnost so temelj kakovostnega dela.",
    Icon: Ruler,
  },
  {
    naslov: "Zanesljivost",
    tekst: "Držimo se dogovorov in poskrbimo, da je delo opravljeno odgovorno.",
    Icon: Handshake,
  },
  {
    naslov: "Jasna komunikacija",
    tekst: "Stranki razložimo potek dela, možnosti in priporočene rešitve.",
    Icon: MessageSquareText,
  },
];

const STEVILKE = [
  { n: "5+", t: "let izkušenj z elektro deli" },
  { n: "100+", t: "izvedenih projektov" },
  { n: "100%", t: "preverjena in varna izvedba" },
  { n: "7", t: "krajev v okolici Maribora, kjer delamo" },
];

export default function ONas() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${SITE_URL}/o-nas`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": BUSINESS_ID },
          }),
        }}
      />
      <SiteHeader active="/o-nas" />

      <main id="main">
        <section className="page-hero" aria-labelledby="onas-title">
          <div className="frame">
            <PulseLine className="line-art--hero" />
            <div className="wrap page-hero__inner">
              <div data-enter>
                <Eyebrow>O nas</Eyebrow>
                <h1 id="onas-title" className="h1">
                  Električar iz Maribora, ki stavi na{" "}
                  <span className="serif">zanesljivost</span>
                </h1>
              </div>
              <div className="page-hero__bottom" data-enter>
                <p>
                  {NAME} izvaja elektro storitve za domove, stanovanja,
                  novogradnje in podjetja na območju Maribora in okolice. Naš
                  cilj je, da je vsako elektro delo izvedeno strokovno,
                  pregledno in varno.
                </p>
                <Btn href="/kontakt#povprasevanje">Pošlji povpraševanje</Btn>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="pristop-title">
          <div className="wrap">
            <div className="statement-row">
              <div>
                <Eyebrow>Naš pristop</Eyebrow>
                <h2 id="pristop-title" className="sr-only">
                  Naš pristop
                </h2>
              </div>
              <WordReveal text="Pri elektro delih je pomembno, da je vse izvedeno pravilno že prvič. Najprej razumemo potrebe stranke, nato predlagamo ustrezno rešitev in izvedemo dela na način, ki omogoča varno in dolgoročno uporabo." />
            </div>
            <div className="story-media">
              <div className="zoom">
                <Photo
                  src={PHOTOS.cabinetWork}
                  alt="Električar ureja kable v razdelilni omarici"
                  source="illustration"
                  subject="electrician wiring a distribution cabinet"
                  sizes="(max-width: 640px) 100vw, 800px"
                />
              </div>
              <div className="zoom">
                <Photo
                  src={PHOTOS.breakerPanel}
                  alt="Urejeno ožičenje varovalk v električni omarici"
                  subject="wired breaker panel"
                  sizes="(max-width: 640px) 100vw, 480px"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          style={{ paddingTop: 0 }}
          aria-labelledby="vrednote-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<ShieldCheck size={14} strokeWidth={2.4} />}>
                  Vrednote
                </Eyebrow>
                <h2 id="vrednote-title" className="h2">
                  Kaj nam je <span className="serif">pomembno</span>?
                </h2>
              </div>
            </div>
            <div className="card-grid">
              {VREDNOTE.map(({ naslov, tekst, Icon }) => (
                <article key={naslov} className="card card--accent">
                  <span className="card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="h3">{naslov}</h3>
                    <p>{tekst}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section section--white"
          aria-labelledby="stevilke-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow>Območje dela</Eyebrow>
                <h2 id="stevilke-title" className="h2">
                  Delujemo v <span className="serif">Mariboru</span> in okolici
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">
                  Elektro storitve izvajamo predvsem na območju Maribora in
                  okolice. Za večje projekte se lahko dogovorimo tudi za izvedbo
                  na širšem območju.
                </p>
              </div>
            </div>
            <div className="numbers">
              {STEVILKE.map((s) => (
                <div key={s.t} className="number">
                  <strong>{s.n}</strong>
                  <span>{s.t}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <CtaBar ctaHref="/kontakt#povprasevanje" />
    </>
  );
}
