import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Btn, PulseLine } from "@/components/site/ui";
import { EMAIL, NAME, TELEFON, TEL_HREF } from "@/lib/site";
import { PHOTO_CREDITS } from "@/lib/photos";
import { SERVICE_NAV, serviceHref } from "@/lib/service-nav";

const COMPANY = [
  { label: "Domov", href: "/" },
  { label: "Storitve", href: "/#storitve" },
  { label: "O nas", href: "/o-nas" },
  { label: "Kontakt", href: "/kontakt" },
];

const EXPLORE = [
  { label: "Kako poteka sodelovanje", href: "/#proces" },
  { label: "Pogosta vprašanja", href: "/#vprasanja" },
  { label: "Pošlji povpraševanje", href: "/kontakt#povprasevanje" },
  { label: "Območje dela", href: "/kontakt#obmocje" },
];

export default function SiteFooter({
  ctaHref = "/kontakt#povprasevanje",
}: {
  ctaHref?: string;
}) {
  return (
    <footer className="site-footer">
      <div className="frame footer__frame">
        <div className="wrap">
          <div className="footer__cta">
            <div>
              <h2 className="h2">
                Iščete zanesljivega <span className="serif">električarja</span>?
              </h2>
              <p>
                Kontaktirajte nas in preverite, kako vam lahko pomagamo pri
                vašem projektu.
              </p>
            </div>
            <div className="btn-row">
              <Btn href={ctaHref}>Pošlji povpraševanje</Btn>
              <Btn href={TEL_HREF} variant="glass">
                Pokliči zdaj
              </Btn>
            </div>
          </div>

          <div className="footer__grid">
            <div className="footer__brand">
              <Image
                src="/brand/el-janko-mont-horizontal-transparent.png"
                alt={NAME}
                width={1539}
                height={1022}
                sizes="210px"
                style={{ objectFit: "cover", aspectRatio: "1539 / 380" }}
              />
              <p>
                Zanesljive elektro storitve za domove, podjetja in novogradnje v
                Mariboru in okolici.
              </p>
              <div className="footer__contacts">
                <a className="footer__contact" href={`mailto:${EMAIL}`}>
                  <span className="footer__contact-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span>
                    <small>E-mail</small>
                    <strong>{EMAIL}</strong>
                  </span>
                </a>
                <a className="footer__contact" href={TEL_HREF}>
                  <span className="footer__contact-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span>
                    <small>Telefon</small>
                    <strong>{TELEFON}</strong>
                  </span>
                </a>
                <div className="footer__contact">
                  <span className="footer__contact-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <small>Območje dela</small>
                    <strong>Maribor in okolica</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="footer__panel">
              <div>
                <h3>Podjetje</h3>
                <ul>
                  {COMPANY.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Raziščite</h3>
                <ul>
                  {EXPLORE.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="footer__services">
                <h3>Storitve</h3>
                <ul>
                  {SERVICE_NAV.map(({ slug, label, Icon }) => (
                    <li key={slug}>
                      <Link href={serviceHref(slug)}>
                        <span className="footer__svc-icon" aria-hidden="true">
                          <Icon size={15} strokeWidth={2} />
                        </span>
                        <span>{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 {NAME}. Vse pravice pridržane.</span>
            <a className="footer__top" href="#top">
              Na vrh <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>

          <p className="footer__credits">{PHOTO_CREDITS}</p>

          <div style={{ position: "relative" }}>
            <PulseLine className="line-art--footer" />
            <p className="footer__word" aria-hidden="true">
              El Janko Mont
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
