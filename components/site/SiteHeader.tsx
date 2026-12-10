"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Btn } from "@/components/site/ui";
import { EMAIL, TELEFON, TEL_HREF, NAME } from "@/lib/site";
import { SERVICE_NAV, serviceHref } from "@/lib/service-nav";

const SERVICES_HREF = "/#storitve";

const NAV = [
  { label: "Domov", href: "/" },
  { label: "Storitve", href: "/#storitve" },
  { label: "O nas", href: "/o-nas" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function SiteHeader({
  active,
  ctaHref = "/kontakt#povprasevanje",
}: {
  active: string;
  ctaHref?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(active);
  const [subOpen, setSubOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const services = active === "/" ? document.getElementById("storitve") : null;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!services) return;
      // "Storitve" is the active item while the services section holds the middle of the screen.
      const r = services.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      setCurrent(r.top <= mid && r.bottom >= mid ? "/#storitve" : "/");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header${scrolled || open ? " is-scrolled" : ""}`}
      >
        <div className="site-header__inner wrap">
          <Link
            href="/"
            className="site-header__logo"
            aria-label={`${NAME}, domov`}
            onClick={() => setOpen(false)}
          >
            <Image
              src="/brand/el-janko-mont-horizontal-transparent.png"
              alt={NAME}
              width={1539}
              height={1022}
              priority
              sizes="200px"
              style={{
                objectFit: "cover",
                aspectRatio: "1539 / 380",
                objectPosition: "center",
              }}
            />
          </Link>

          <nav className="site-nav" aria-label="Glavna navigacija">
            {NAV.map((item) =>
              item.href === SERVICES_HREF ? (
                <div key={item.href} className="nav-drop">
                  <Link
                    href={item.href}
                    aria-current={item.href === current ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  <div className="nav-drop__panel">
                    <ul>
                      {SERVICE_NAV.map(({ slug, label, Icon }) => {
                        const href = serviceHref(slug);
                        return (
                          <li key={slug}>
                            <Link
                              href={href}
                              aria-current={pathname === href ? "page" : undefined}
                            >
                              <span className="nav-drop__icon" aria-hidden="true">
                                <Icon size={16} strokeWidth={2} />
                              </span>
                              <span>{label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.href === current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="site-header__actions">
            <Btn href={ctaHref} size="sm">
              Pošlji povpraševanje
            </Btn>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Zapri meni" : "Odpri meni"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobilna navigacija">
            {NAV.map((item) =>
              item.href === SERVICES_HREF ? (
                <div key={item.href} className="mobile-menu__group">
                  <div className="mobile-menu__row">
                    <Link
                      href={item.href}
                      aria-current={item.href === current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="mobile-menu__toggle"
                      aria-expanded={subOpen}
                      aria-controls="mobile-storitve"
                      aria-label={subOpen ? "Skrij storitve" : "Prikaži storitve"}
                      onClick={() => setSubOpen((v) => !v)}
                    >
                      <ChevronDown size={24} aria-hidden="true" />
                    </button>
                  </div>
                  {subOpen && (
                    <ul id="mobile-storitve" className="mobile-menu__sub">
                      {SERVICE_NAV.map((sv) => {
                        const href = serviceHref(sv.slug);
                        return (
                          <li key={sv.slug}>
                            <Link
                              href={href}
                              aria-current={pathname === href ? "page" : undefined}
                              onClick={() => setOpen(false)}
                            >
                              {sv.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.href === current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mobile-menu__contact">
            <Btn href={ctaHref}>Pošlji povpraševanje</Btn>
            <a href={TEL_HREF}>{TELEFON}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      )}
    </>
  );
}
