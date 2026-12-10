import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Car,
  Cable,
  ClipboardList,
  Clock,
  Factory,
  FileCheck2,
  Flame,
  Gauge,
  Home as HomeIcon,
  KeyRound,
  Layers,
  Lightbulb,
  MessageCircleQuestion,
  Plug,
  Plus,
  ShieldCheck,
  Smartphone,
  Sun,
  ToggleRight,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ContactSection, { CtaBar } from "@/components/site/ContactSection";
import { Btn, Eyebrow, Photo, PulseLine } from "@/components/site/ui";
import { WordReveal } from "@/components/site/motion";
import { BUSINESS_ID, NAME, OBMOCJA, SITE_URL } from "@/lib/site";
import {
  SERVICES,
  getService,
  serviceHref,
  type IconName,
  type ServicePage,
} from "@/lib/services";

const ICONS: Record<IconName, LucideIcon> = {
  home: HomeIcon,
  building: Building2,
  car: Car,
  gauge: Gauge,
  plug: Plug,
  shield: ShieldCheck,
  alert: AlertTriangle,
  file: FileCheck2,
  flame: Flame,
  key: KeyRound,
  zap: Zap,
  layers: Layers,
  factory: Factory,
  lightbulb: Lightbulb,
  sun: Sun,
  smartphone: Smartphone,
  wrench: Wrench,
  toggle: ToggleRight,
  cable: Cable,
  clock: Clock,
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const url = serviceHref(s.slug);
  return {
    title: { absolute: `${s.title} | ${NAME}` },
    description: s.description,
    alternates: { canonical: url },
    openGraph: { url, title: `${s.title} | ${NAME}`, description: s.description },
  };
}

function Title({ t }: { t: ServicePage["h1"] }) {
  return (
    <>
      {t.before}
      <span className="serif">{t.accent}</span>
      {t.after}
    </>
  );
}

function jsonLd(s: ServicePage) {
  const url = `${SITE_URL}${serviceHref(s.slug)}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: OBMOCJA.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      about: { "@id": `${url}#service` },
      mainEntity: s.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Domov", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Storitve",
          item: `${SITE_URL}/#storitve`,
        },
        { "@type": "ListItem", position: 3, name: s.short, item: url },
      ],
    },
  ];
}

export default async function StoritevPage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const related = s.related
    .map((slug) => getService(slug))
    .filter((o): o is ServicePage => Boolean(o));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(s)) }}
      />
      <SiteHeader active="/#storitve" ctaHref="#povprasevanje" />

      <main id="main">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="svc-title">
          <div className="frame">
            <div className="cover-media page-hero__media">
              <Photo
                src={`/generated/services/hero/${s.slug}.jpg`}
                alt={s.heroAlt}
                source="illustration"
                subject={s.heroAlt}
                sizes="100vw"
                priority
              />
            </div>
            <PulseLine className="line-art--hero" />
            <div className="wrap page-hero__inner">
              <div data-enter>
                <nav className="crumbs" aria-label="Drobtine">
                  <Link href="/">Domov</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/#storitve">Storitve</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{s.short}</span>
                </nav>
                <h1 id="svc-title" className="h1 svc-page__h1">
                  <Title t={s.h1} />
                </h1>
              </div>
              <div className="page-hero__bottom" data-enter>
                <p>{s.heroText}</p>
                <div className="btn-row">
                  <Btn href="#povprasevanje">Pošlji povpraševanje</Btn>
                  <Btn href="#postopek" variant="glass">
                    Kako poteka
                  </Btn>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UVOD */}
        <section className="section" aria-labelledby="uvod-title">
          <div className="wrap">
            <div className="statement-row">
              <div>
                <Eyebrow>{s.short}</Eyebrow>
                <h2 id="uvod-title" className="sr-only">
                  {s.name} v Mariboru in okolici
                </h2>
              </div>
              <WordReveal text={s.statement} />
            </div>
            <div className="story-media">
              {s.photos.map((p) => (
                <div key={p.src} className="zoom">
                  <Photo
                    src={p.src}
                    alt={p.alt}
                    source={p.source}
                    subject={p.subject}
                    sizes="(max-width: 640px) 100vw, 800px"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KDAJ */}
        <section
          className="section"
          style={{ paddingTop: 0 }}
          aria-labelledby="kdaj-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<ShieldCheck size={14} strokeWidth={2.4} />}>
                  Kdaj
                </Eyebrow>
                <h2 id="kdaj-title" className="h2">
                  <Title t={s.when.title} />
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">{s.when.lead}</p>
              </div>
            </div>
            <div className="card-grid">
              {s.when.items.map(({ naslov, tekst, icon }) => {
                const Icon = ICONS[icon];
                return (
                  <article key={naslov} className="card card--accent">
                    <span className="card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="h3">{naslov}</h3>
                      <p>{tekst}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* KAJ VKLJUČUJE */}
        <section
          className="section section--white"
          aria-labelledby="obseg-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<ClipboardList size={14} strokeWidth={2.4} />}>
                  Obseg del
                </Eyebrow>
                <h2 id="obseg-title" className="h2">
                  <Title t={s.includes.title} />
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">{s.includes.lead}</p>
              </div>
            </div>
            <div className="svc-scope">
              <ol className="checklist">
                {s.includes.items.map((item, i) => (
                  <li key={item}>
                    <span className="checklist__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <aside className="card card--navy svc-scope__prep">
                <span className="card__icon" aria-hidden="true">
                  <ClipboardList size={20} />
                </span>
                <h3 className="h3">{s.prep.title}</h3>
                <ul>
                  {s.prep.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Btn href="#povprasevanje">Pošlji povpraševanje</Btn>
                <PulseLine />
              </aside>
            </div>
          </div>
        </section>

        {/* POSTOPEK */}
        <section id="postopek" className="section" aria-labelledby="postopek-title">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow icon={<Wrench size={14} strokeWidth={2.4} />}>
                  Postopek
                </Eyebrow>
                <h2 id="postopek-title" className="h2">
                  Kako poteka <span className="serif">izvedba</span>?
                </h2>
              </div>
              <div className="head-row__side">
                <p className="lead">
                  Od prvega sporočila do preverjenega delovanja, v petih
                  korakih.
                </p>
              </div>
            </div>
            <ol
              className="steps"
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              {s.steps.map((k, i) => (
                <li key={k.naslov} className="step">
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
                Odgovori na vprašanja, ki jih slišimo najpogosteje. Za vse
                ostalo nas pokličite ali pošljite povpraševanje.
              </p>
              <Btn href="#povprasevanje" variant="navy">
                Vprašajte nas
              </Btn>
            </div>
            <div className="faq__list">
              {s.faq.map((f, i) => (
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

        {/* DRUGE STORITVE */}
        <section
          className="section section--white"
          aria-labelledby="druge-title"
        >
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow>Druge storitve</Eyebrow>
                <h2 id="druge-title" className="h2">
                  Kaj še <span className="serif">uredimo</span>?
                </h2>
              </div>
            </div>
            <div className="card-grid">
              {related.map((o) => (
                <Link
                  key={o.slug}
                  href={serviceHref(o.slug)}
                  className="card svc-link"
                >
                  <span className="card__icon" aria-hidden="true">
                    <Zap size={20} />
                  </span>
                  <div>
                    <h3 className="h3">{o.short}</h3>
                    <p>{o.teaser}</p>
                  </div>
                  <span className="svc-link__more">
                    Več o storitvi <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              ))}
              <Link href="/#storitve" className="card card--navy svc-link">
                <span className="card__icon" aria-hidden="true">
                  <Layers size={20} />
                </span>
                <div>
                  <h3 className="h3">Vse elektro storitve</h3>
                  <p>
                    Vseh {SERVICES.length} elektro storitev za domove, novogradnje
                    in podjetja na enem mestu.
                  </p>
                </div>
                <span className="svc-link__more">
                  Poglej vse <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <ContactSection
          title={<Title t={s.contactTitle} />}
          text="Na kratko opišite, kaj potrebujete, in dodajte lokacijo. Odgovorimo s predlogom rešitve in naslednjim korakom."
          intro="Storitev je že izbrana. Dodajte še nekaj besed o objektu in svoje kontaktne podatke."
          note="Vaše podatke uporabimo izključno za pripravo odgovora na povpraševanje."
          defaultService={s.formLabel}
        />
      </main>

      <SiteFooter ctaHref="#povprasevanje" />
      <CtaBar ctaHref="#povprasevanje" />
    </>
  );
}
