import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Home as HomeIcon,
  MessageCircleQuestion,
  Plus,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ContactSection, { CtaBar } from "@/components/site/ContactSection";
import { Btn, Eyebrow, Photo, PulseLine } from "@/components/site/ui";
import { HScroll, WordReveal } from "@/components/site/motion";
import HeroVideo from "@/components/site/HeroVideo";
import { BUSINESS_ID, NAME } from "@/lib/site";
import { PHOTOS } from "@/lib/photos";
import { SERVICES, serviceHref } from "@/lib/services";

export const metadata: Metadata = {
  title: {
    absolute: `Električar Maribor in okolica | ${NAME}`,
  },
  description:
    "Zanesljive elektro storitve v Mariboru in okolici. Hišne in industrijske inštalacije, polnilnice, meritve, omarice, razsvetljava in elektro vzdrževanje.",
  alternates: { canonical: "/" },
};

type Service = {
  naslov: string;
  tekst: string;
  pill: string;
  photo: string;
  subject: string;
};

const STORITVE: Service[] = [
  {
    naslov: "Elektroinštalacije",
    tekst:
      "Izvedba elektroinštalacij za hiše, stanovanja, novogradnje, adaptacije in poslovne prostore.",
    pill: "Novogradnje in adaptacije",
    photo: "/generated/services/elektroinstalacije.jpg",
    subject: "cable runs into a distribution cabinet",
  },
  {
    naslov: "Hišne inštalacije",
    tekst:
      "Varne in pregledno izvedene električne inštalacije za hiše, stanovanja in manjše objekte.",
    pill: "Hiše in stanovanja",
    photo: "/generated/services/hisne-instalacije.jpg",
    subject: "electrician wiring a meter base on a house wall",
  },
  {
    naslov: "Industrijske inštalacije",
    tekst:
      "Zanesljive električne inštalacije za delavnice, poslovne prostore in industrijske objekte.",
    pill: "Delavnice in obrati",
    photo: "/generated/services/industrijske-instalacije.jpg",
    subject: "industrial installation",
  },
  {
    naslov: "Električne polnilnice",
    tekst:
      "Montaža električnih polnilnic za domove, podjetja in večstanovanjske objekte.",
    pill: "Domovi in podjetja",
    photo: "/generated/services/polnilnice.jpg",
    subject: "row of electric vehicle chargers",
  },
  {
    naslov: "Prenova elektroinštalacij",
    tekst:
      "Zamenjava in posodobitev starih inštalacij za varnejšo, preglednejšo in bolj zanesljivo uporabo.",
    pill: "Stare napeljave",
    photo: "/generated/services/prenova.jpg",
    subject: "old fuse box before renovation",
  },
  {
    naslov: "Električne omarice",
    tekst:
      "Ureditev, menjava, montaža in nadgradnja električnih omaric ter varovalk.",
    pill: "Montaža in nadgradnja",
    photo: "/generated/services/omarice.jpg",
    subject: "wired breaker panel",
  },
  {
    naslov: "Meritve elektroinštalacij",
    tekst:
      "Izvajanje meritev za preverjanje varnosti, ustreznosti in pravilnega delovanja elektroinštalacij.",
    pill: "Varnost in ustreznost",
    photo: "/generated/services/meritve.jpg",
    subject: "multimeter",
  },
  {
    naslov: "Razsvetljava",
    tekst:
      "Montaža notranje in zunanje razsvetljave za domove, poslovne prostore, okolico objektov in delovne površine.",
    pill: "Notranja in zunanja",
    photo: "/generated/services/razsvetljava.jpg",
    subject: "lighting",
  },
  {
    naslov: "Pametne inštalacije",
    tekst:
      "Sodobne elektro rešitve za več udobja, boljši nadzor in učinkovitejše upravljanje prostora.",
    pill: "Udobje in nadzor",
    photo: "/generated/services/pametne-instalacije.jpg",
    subject: "smart installation",
  },
  {
    naslov: "Vtičnice, stikala in varovalke",
    tekst:
      "Montaža, menjava in ureditev osnovnih elektro elementov za varno in praktično uporabo.",
    pill: "Manjša elektro dela",
    photo: "/generated/services/vticnice.jpg",
    subject: "back of a socket module with N and L terminals",
  },
  {
    naslov: "Elektro vzdrževanje",
    tekst:
      "Redno in občasno elektro vzdrževanje za podjetja, poslovne prostore in večje objekte.",
    pill: "Za podjetja",
    photo: "/generated/services/vzdrzevanje.jpg",
    subject: "electrician working from a lift on a building",
  },
];

const PROCES = [
  {
    naslov: "Pošljete povpraševanje",
    tekst:
      "Preko obrazca ali telefona nam sporočite, kaj potrebujete in kje se objekt nahaja.",
  },
  {
    naslov: "Pregledamo zahteve",
    tekst:
      "Preverimo obseg del in se po potrebi dogovorimo za ogled ali dodatne informacije.",
  },
  {
    naslov: "Pripravimo predlog izvedbe",
    tekst: "Predlagamo ustrezno rešitev in jasno opredelimo naslednje korake.",
  },
  {
    naslov: "Izvedemo elektro dela",
    tekst:
      "Dela izvedemo strokovno, varno in z mislijo na dolgoročno zanesljivost.",
  },
  {
    naslov: "Preverimo delovanje",
    tekst:
      "Po zaključku preverimo izvedbo in poskrbimo, da je vse pripravljeno za uporabo.",
  },
];

const STEVILKE = [
  { n: "5+", t: "let izkušenj z elektro deli" },
  { n: "100+", t: "izvedenih projektov" },
  { n: "100%", t: "preverjena in varna izvedba" },
  { n: "11", t: "elektro storitev na enem mestu" },
];

const FAQ = [
  {
    q: "Ali delujete samo v Mariboru?",
    a: "Primarno delujemo na območju Maribora in okolice. Za večje projekte se lahko dogovorimo tudi za izvedbo na širšem območju.",
  },
  {
    q: "Ali izvajate tudi manjša elektro dela?",
    a: "Da. Uredimo tudi manjše storitve, kot so montaža vtičnic, stikal, luči, varovalk in druga osnovna elektro dela.",
  },
  {
    q: "Ali izvajate elektroinštalacije za novogradnje?",
    a: "Da. Izvajamo elektroinštalacije za hiše, stanovanja, novogradnje in poslovne objekte.",
  },
  {
    q: "Ali izvajate meritve elektroinštalacij?",
    a: "Da. Meritve so pomembne za preverjanje varnosti, ustreznosti in pravilnega delovanja elektroinštalacij.",
  },
  {
    q: "Kako najhitreje dobim ponudbo?",
    a: "Najhitreje tako, da izpolnite obrazec in na kratko opišete, kaj potrebujete. Pri večjih projektih se lahko dogovorimo tudi za ogled.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            about: { "@id": BUSINESS_ID },
            mainEntity: FAQ.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <SiteHeader active="/" ctaHref="#povprasevanje" />

      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="frame hero__frame">
            <HeroVideo
              poster={PHOTOS.hero}
              src="/generated/hero/hero.mp4"
              alt="Električar ureja ožičenje v razdelilni omarici"
            />
            <PulseLine className="line-art--hero" />

            <div className="wrap hero__inner">
              <div
                data-enter
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div className="hero__badge">
                  <span className="hero__badge-icon" aria-hidden="true">
                    <Zap size={17} strokeWidth={2.4} />
                  </span>
                  <span className="hero__badge-text">
                    <strong>Maribor in okolica</strong>
                    <span>elektro storitve za domove in podjetja</span>
                  </span>
                </div>
                <h1 id="hero-title" className="h1 hero__title">
                  Električar za <span className="serif">Maribor</span> in
                  okolico
                </h1>
              </div>

              <div className="hero__bottom" data-enter>
                <div className="hero__copy">
                  <p>
                    Zanesljive elektro storitve za domove, stanovanja,
                    novogradnje in podjetja. Poskrbimo za varne, urejene in
                    strokovno izvedene elektro rešitve, od manjših montaž do
                    celovitih elektroinštalacij.
                  </p>
                  <div className="btn-row">
                    <Btn href="#povprasevanje">Pošlji povpraševanje</Btn>
                    <Btn href="#storitve" variant="glass">
                      Poglej storitve
                    </Btn>
                  </div>
                </div>
                <div className="hero__stats">
                  <div className="glass-stat">
                    <span>Izkušnje</span>
                    <strong>5+ let</strong>
                  </div>
                  <div className="glass-stat">
                    <span>Izvedeni projekti</span>
                    <strong>100+</strong>
                  </div>
                  <div className="glass-stat">
                    <span>Storitve</span>
                    <strong>11</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CELOSTNI PRISTOP */}
        <section className="section" aria-labelledby="pristop-title">
          <div className="wrap">
            <div className="statement-row">
              <div>
                <Eyebrow>Celostni pristop</Eyebrow>
                <h2 id="pristop-title" className="sr-only">
                  Elektro storitve na enem mestu
                </h2>
              </div>
              <WordReveal text="Pri elektro delih je pomembno, da so izvedena varno, natančno in dolgoročno zanesljivo. Zato vsak projekt obravnavamo celostno, od svetovanja do izvedbe, preverjanja in zaključka." />
            </div>

            <div className="bento">
              <article className="card card--photo">
                <div className="cover-media">
                  <Photo
                    src={PHOTOS.homeClients}
                    alt="Električar montira stropno svetilko v prenovljenem domu"
                    source="illustration"
                    subject="electrician fitting a ceiling light in a home"
                    sizes="(max-width: 980px) 100vw, 640px"
                  />
                </div>
                <span className="card__tag">
                  <span className="card__icon" aria-hidden="true">
                    <HomeIcon size={14} />
                  </span>
                  Za zasebne stranke
                </span>
                <div style={{ display: "grid", gap: 12 }}>
                  <h3 className="h3">Za domove, stanovanja in novogradnje</h3>
                  <p>
                    Ne glede na to, ali gradite hišo, prenavljate stanovanje ali
                    želite urediti posamezno elektro rešitev, poskrbimo za
                    strokovno izvedbo, jasen dogovor in urejen zaključek del.
                  </p>
                </div>
              </article>

              <article className="card">
                <span className="card__icon" aria-hidden="true">
                  <Building2 size={20} />
                </span>
                <h3 className="h3">Elektro rešitve za podjetja</h3>
                <p>
                  Izvajamo elektro dela za pisarne, lokale, delavnice,
                  skladišča, poslovne prostore in večstanovanjske objekte.
                </p>
                <div className="card__thumb">
                  <Photo
                    src={PHOTOS.cableTray}
                    alt="Kabelska polica s položenimi kabli v poslovnem objektu"
                    subject="cable tray in a commercial building"
                    sizes="(max-width: 980px) 50vw, 400px"
                  />
                </div>
              </article>

              <article className="card card--navy">
                <span className="card__icon" aria-hidden="true">
                  <ShieldCheck size={20} />
                </span>
                <h3 className="h3">Zakaj izbrati {NAME}?</h3>
                <p>
                  Ker pri elektriki ni prostora za površno izvedbo. Naš cilj je,
                  da so elektro dela narejena varno, pregledno in tako, da vam
                  dolgoročno služijo brez skrbi.
                </p>
                <PulseLine />
              </article>
            </div>
          </div>
        </section>

        {/* STORITVE */}
        <section
          id="storitve"
          className="section--navy on-navy"
          aria-labelledby="storitve-title"
        >
          <HScroll
            head={
              <div
                className="head-row"
                style={{ marginBottom: "clamp(32px, 4vh, 56px)" }}
              >
                <div>
                  <Eyebrow>Storitve</Eyebrow>
                  <h2 id="storitve-title" className="h2">
                    Kaj lahko <span className="serif">uredimo</span> za vas?
                  </h2>
                </div>
                <div className="head-row__side">
                  <p className="lead">
                    Na enem mestu uredimo širok nabor elektro storitev za
                    domove, stanovanja, novogradnje in podjetja.
                  </p>
                </div>
              </div>
            }
          >
            {STORITVE.map((s, i) => {
              const page = SERVICES.find((p) => p.short === s.naslov);
              const href = page ? serviceHref(page.slug) : undefined;
              const body = (
                <>
                  <div className="cover-media">
                    <Photo
                      src={s.photo}
                      alt=""
                      source="illustration"
                      subject={s.subject}
                      sizes="(max-width: 980px) 80vw, 420px"
                    />
                  </div>
                  <div className="svc__top">
                    <span className="svc__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="svc__pill">{s.pill}</span>
                  </div>
                  <div className="svc__body">
                    <h3 className="h3">{s.naslov}</h3>
                    <p>{s.tekst}</p>
                    {href && (
                      <span className="svc__more">
                        Več o storitvi{" "}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </>
              );
              return href ? (
                <Link key={s.naslov} href={href} className="svc">
                  {body}
                </Link>
              ) : (
                <article key={s.naslov} className="svc">
                  {body}
                </article>
              );
            })}
          </HScroll>
        </section>

        {/* PROCES */}
        <section id="proces" className="section" aria-labelledby="proces-title">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<Wrench size={14} strokeWidth={2.4} />}>
                  Proces
                </Eyebrow>
                <h2 id="proces-title" className="h2">
                  Kako poteka <span className="serif">sodelovanje</span>?
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">
                  Pet korakov, ena ekipa. Od prvega klica do preverjenega
                  delovanja.
                </p>
                <Btn href="#povprasevanje" variant="navy">
                  Pošlji povpraševanje
                </Btn>
              </div>
            </div>
            <ol
              className="steps"
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              {PROCES.map((k, i) => (
                <li key={k.naslov} className="step">
                  {i === PROCES.length - 1 && (
                    <Image
                      className="step__art"
                      src="/generated/process-blueprint.webp"
                      alt=""
                      width={720}
                      height={1220}
                      sizes="300px"
                      data-source="illustration"
                      data-subject="blueprint of a distribution cabinet and pylon"
                    />
                  )}
                  <span className="step__num">{i + 1}</span>
                  <div>
                    <h3 className="h3">{k.naslov}</h3>
                    <p>{k.tekst}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ŠTEVILKE */}
        <section
          className="section section--white"
          aria-labelledby="stevilke-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow>Številke</Eyebrow>
                <h2 id="stevilke-title" className="h2">
                  Lokalna ekipa, ki jo poznate{" "}
                  <span className="serif">po imenu</span>
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">
                  Podjetjem in fizičnim strankam v Mariboru in okolici pomagamo
                  pri novogradnjah, prenovah, vzdrževanju in meritvah.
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

        {/* ZA KOGA */}
        <section className="section" aria-labelledby="zakoga-title">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<Users size={14} strokeWidth={2.4} />}>
                  Za koga
                </Eyebrow>
                <h2 id="zakoga-title" className="h2">
                  Za koga izvajamo <span className="serif">elektro</span>{" "}
                  storitve?
                </h2>
              </div>
            </div>
            <div className="audience">
              <article className="card card--navy">
                <p className="statement" style={{ color: "#fff" }}>
                  Podjetja potrebujejo zanesljive elektro rešitve, ki omogočajo
                  nemoteno delo in varno uporabo prostorov.
                </p>
                <div className="audience__foot">
                  <span className="card__icon" aria-hidden="true">
                    <Building2 size={20} />
                  </span>
                  <span>
                    <strong>Podjetja</strong>
                    <span>
                      Za pisarne, lokale, skladišča, delavnice in poslovne
                      prostore.
                    </span>
                  </span>
                </div>
                <PulseLine />
              </article>
              <div className="audience__stack">
                <article className="card">
                  <span className="card__icon" aria-hidden="true">
                    <HomeIcon size={20} />
                  </span>
                  <div>
                    <h3 className="h3">Lastniki hiš in stanovanj</h3>
                    <p>
                      Za prenove, novogradnje, adaptacije in manjša elektro
                      dela.
                    </p>
                  </div>
                </article>
                <article className="card">
                  <span className="card__icon" aria-hidden="true">
                    <Wrench size={20} />
                  </span>
                  <div>
                    <h3 className="h3">Investitorji in izvajalci</h3>
                    <p>
                      Za novogradnje, večje prenove in projekte, kjer je
                      potrebna usklajena izvedba.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="vprasanja"
          className="section"
          style={{ paddingTop: 0 }}
          aria-labelledby="faq-title"
        >
          <div className="wrap faq">
            <div className="faq__intro">
              <div>
                <Eyebrow
                  icon={<MessageCircleQuestion size={14} strokeWidth={2.4} />}
                >
                  Vprašanja
                </Eyebrow>
                <h2 id="faq-title" className="h2">
                  Pogosta <span className="serif">vprašanja</span>
                </h2>
              </div>
              <p className="lead">
                Kratki odgovori o območju dela, manjših posegih, novogradnjah,
                meritvah in ponudbi.
              </p>
              <Btn href="#povprasevanje" variant="navy">
                Vprašajte nas
              </Btn>
            </div>
            <div className="faq__list">
              {FAQ.map((f, i) => (
                <details key={f.q} className="faq__item" open={i === 0}>
                  <summary>
                    {f.q}
                    <span className="faq__plus" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <ContactSection
          title={
            <>
              Potrebujete električarja v <span className="serif">Mariboru</span>{" "}
              ali okolici?
            </>
          }
          text="Pošljite povpraševanje in nam povejte, kaj želite urediti. Pripravili bomo predlog rešitve in se dogovorili za naslednji korak."
          intro="Na kratko opišite, kaj potrebujete. Odgovorili vam bomo v najkrajšem možnem času."
          note="Vaše podatke uporabimo izključno za pripravo odgovora na povpraševanje."
        />
      </main>

      <SiteFooter ctaHref="#povprasevanje" />
      <CtaBar ctaHref="#povprasevanje" />
    </>
  );
}
