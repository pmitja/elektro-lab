"use client";

import { useEffect, useRef, type ReactNode } from "react";

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Statement that inks in word by word as its own section scrolls through the viewport. */
export function WordReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".word"));
    el.classList.add("is-armed");
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the paragraph top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = Math.min(
        1,
        Math.max(0, (start - r.top) / (start - end + r.height)),
      );
      const on = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-on", i < on));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.classList.remove("is-armed");
    };
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className={`statement word-reveal ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="word">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/**
 * Pinned horizontal track: the section is as tall as the track is wide,
 * the sticky inner stays put while the cards slide left. Off on phones and under reduced motion,
 * where the track scrolls sideways by touch instead.
 */
export function HScroll({
  head,
  children,
}: {
  head: ReactNode;
  children: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    let raf = 0;
    let distance = 0;
    const active = () => window.innerWidth > 980 && !reduced();

    const measure = () => {
      if (!active()) {
        o.style.height = "";
        t.style.transform = "";
        t.style.overflowX = "auto";
        if (bar.current) bar.current.style.transform = "scaleX(1)";
        return;
      }
      t.style.overflowX = "";
      distance = Math.max(0, t.scrollWidth - t.clientWidth);
      o.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    const update = () => {
      raf = 0;
      if (!active()) return;
      const r = o.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, distance)));
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={outer} className="hscroll">
      <div className="hscroll__sticky">
        <div className="wrap">{head}</div>
        <div className="hscroll__wrapper">
          <div ref={track} className="hscroll__track">
            {children}
          </div>
          <div className="wrap">
            <div className="hscroll__progress" aria-hidden="true">
              <span ref={bar} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
